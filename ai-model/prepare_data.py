import pandas as pd

fake_data = pd.read_csv("data/Fake.csv")
real_data = pd.read_csv("data/True.csv")

fake_data["label"]=1
real_data["label"]=0

all_data = pd.concat([fake_data, real_data])

print("Total news:", len(all_data))
print("Fake news:", len(fake_data))
print("Real news:", len(real_data))

print("\nData ki pehli 3 rows:")
print(all_data.head(3))

all_data = all_data[["title","text","label"]]
all_data["content"] = all_data["title"]+" "+all_data["text"]

all_data=all_data[["content" ,"label"]]


all_data =all_data.dropna()

print("\nClean data:")
print(all_data.head(2))
print("\nFinal shape:", all_data.shape)

all_data.to_csv("data/final_data.csv",index=False)
print("\nData save ho gya -> data/final_data.csv")

# import torch; print(torch.cuda.is_available())
