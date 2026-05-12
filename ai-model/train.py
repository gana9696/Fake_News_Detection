import pandas as pd
from sklearn.model_selection import train_test_split
from transformers import DistilBertTokenizer
from transformers import DistilBertForSequenceClassification
import torch
from torch.utils.data import Dataset, DataLoader

data = pd.read_csv("data/final_data.csv")
data = data.sample(2000, random_state=42)

print("Data load hua:", len(data), "rows")

X = data["content"]
y = data["label"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, 
    test_size=0.2,      # 20% test ke liye
    random_state=42     # Har baar same split ho
)

print("Training data:", len(X_train), "rows")
print("Testing data:", len(X_test), "rows")

print("Tokenizer load ho raha hai...")
tokenizer = DistilBertTokenizer.from_pretrained("distilbert-base-uncased")
print("Tokenizer ready hai!")

example = "This news is completely fake"
tokens = tokenizer(
    example,
    max_length=64,       # Maximum 64 words lo
    truncation=True,     # Zyada lamba ho toh kato
    padding="max_length" # Chhota ho toh pad karo
)
print("\nExample text:", example)
print("Input IDs:", tokens["input_ids"])


class NewsDataset(Dataset):
    def __init__(self,texts,labels):
        self.texts = texts.tolist()
        self.labels = labels.tolist()

    def __len__(self):
        return len(self.texts)

    def __getitem__(self, index):
        text = self.texts[index]

        tokens = tokenizer(
            text,
            max_length=128,
            truncation=True,
            padding="max_length",
            return_tensors="pt"    # PyTorch format
    )

        return {
            # squeeze() extra bracket hata deta hai
            "input_ids": tokens["input_ids"].squeeze(),
            "attention_mask": tokens["attention_mask"].squeeze(),
            "label": torch.tensor(self.labels[index])
        }

train_dataset = NewsDataset(X_train, y_train)
test_dataset  = NewsDataset(X_test, y_test)

print("Train dataset:", len(train_dataset))
print("Test dataset:", len(test_dataset))


train_loader = DataLoader(
    train_dataset,
    batch_size=32,    # 16 news ek baar mein
    shuffle=True      # Har baar random order
)

test_loader = DataLoader(
    test_dataset,
    batch_size=32,    # 16 news ek baar mein
    shuffle=False     # Test mein shuffle mat karo
)

print("Train batches:", len(train_loader))
print("Test batches:", len(test_loader))


print("\nModel load ho raha hai...")

model = DistilBertForSequenceClassification.from_pretrained(
    "distilbert-base-uncased",
    num_labels=2        # Sirf 2 categories: FAKE ya REAL
)

print("Model ready hai!")
device = torch.device("cpu")
model = model.to(device)

print("Device:", device)



optimizer = torch.optim.AdamW(
    model.parameters(),
    lr=2e-5        # Learning rate — kitna seekhe ek baar mein
)


print("\nTraining shuru ho rahi hai...")
print("Yeh 30-40 minute le sakta hai!\n")

EPOCHS = 1
for epoch in range(EPOCHS):

    model.train()        # Model ko training mode mein daalo
    total_loss = 0       # Is epoch ki total loss

    for batch_number, batch in enumerate(train_loader):

        # Batch ka data CPU pe bhejo
        input_ids      = batch["input_ids"].to(device)
        attention_mask = batch["attention_mask"].to(device)
        labels         = batch["label"].to(device)

        # Purani galti saaf karo
        optimizer.zero_grad()

        # Model se prediction lo
        output = model(
            input_ids=input_ids,
            attention_mask=attention_mask,
            labels=labels
        )

        # Loss nikalo — kitni galti ki model ne
        loss = output.loss
        total_loss += loss.item()

        # Model ko batao kahan galti ki
        loss.backward()

        # Model improve karo
        optimizer.step()

        # Har 50 batch pe progress dikhaao
        if batch_number % 50 == 0:
            print(f"Epoch {epoch+1} | Batch {batch_number}/{len(train_loader)} | Loss: {loss.item():.4f}")

    # Epoch khatam — average loss dikhaao
    avg_loss = total_loss / len(train_loader)
    print(f"\nEpoch {epoch+1} khatam! Average Loss: {avg_loss:.4f}\n")

print("Training complete! 🎉")



import os
os.makedirs("model/saved_model", exist_ok=True)

# Model save karo
model.save_pretrained("model/saved_model")

# Tokenizer bhi save karo
tokenizer.save_pretrained("model/saved_model")

print("Model save ho gaya → model/saved_model")