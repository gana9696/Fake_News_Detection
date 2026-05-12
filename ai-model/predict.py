import sys
import json
import os


os.environ['TRANSFORMERS_NO_ADVISORY_WARNINGS'] = 'true'
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'


import torch
from transformers import logging
logging.set_verbosity_error()

from transformers import DistilBertTokenizer
from transformers import DistilBertForSequenceClassification

# ───────────────────────────────
# Step 1: Model load karo
# ───────────────────────────────

tokenizer = DistilBertTokenizer.from_pretrained("model/saved_model")
model     = DistilBertForSequenceClassification.from_pretrained("model/saved_model")

device = torch.device("cpu")
model  = model.to(device)

# Sirf predict karna hai train nahi
model.eval()

# ───────────────────────────────
# Step 2: News text lo
# Node.js command line se bhejega
# ───────────────────────────────

# sys.argv[1] matlab pehla argument
# Jaise: python predict.py "yeh news hai"
#                           ↑ yeh sys.argv[1] hai
news_text = sys.argv[1]

# ───────────────────────────────
# Step 3: Predict karo
# ───────────────────────────────

tokens = tokenizer(
    news_text,
    max_length=128,
    truncation=True,
    padding="max_length",
    return_tensors="pt"
)

input_ids      = tokens["input_ids"].to(device)
attention_mask = tokens["attention_mask"].to(device)

with torch.no_grad():
    output = model(
        input_ids=input_ids,
        attention_mask=attention_mask
    )

probabilities = torch.softmax(output.logits, dim=1)
real_score    = probabilities[0][0].item() * 100
fake_score    = probabilities[0][1].item() * 100

if fake_score > real_score:
    result     = "FAKE"
    confidence = fake_score
else:
    result     = "REAL"
    confidence = real_score

# ───────────────────────────────
# Step 4: Result print karo
# Node.js yeh result padhega
# ───────────────────────────────

import json
print(json.dumps({
    "result":     result,
    "confidence": round(confidence, 2)
}))