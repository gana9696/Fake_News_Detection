import sys
import json
import os
from PIL import Image
import pytesseract

# Tesseract ka path batao Windows pe
pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

# ───────────────────────────────
# Step 1: Image path lo
# Node.js image ka path bhejega
# ───────────────────────────────

image_path = sys.argv[1]

# ───────────────────────────────
# Step 2: Image se text nikalo
# ───────────────────────────────

# Image kholo
image = Image.open(image_path)

# OCR se text nikalo
text = pytesseract.image_to_string(image)

# Text clean karo
text = text.strip()

# ───────────────────────────────
# Step 3: Check karo text mila ya nahi
# ───────────────────────────────

if len(text) < 20:
    print(json.dumps({
        "error": "Image se text nahi nikla — clear image upload karo"
    }))
    sys.exit(1)

# ───────────────────────────────
# Step 4: Ab BERT model se predict karo
# ───────────────────────────────

os.environ['TRANSFORMERS_NO_ADVISORY_WARNINGS'] = 'true'

import torch
from transformers import logging
logging.set_verbosity_error()

from transformers import DistilBertTokenizer
from transformers import DistilBertForSequenceClassification

# Model load karo
tokenizer = DistilBertTokenizer.from_pretrained("model/saved_model")
model     = DistilBertForSequenceClassification.from_pretrained("model/saved_model")

device = torch.device("cpu")
model  = model.to(device)
model.eval()

# Sirf pehle 512 characters lo
text = text[:512]

# Tokenize karo
tokens = tokenizer(
    text,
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

# Result + extracted text print karo
print(json.dumps({
    "result":     result,
    "confidence": round(confidence, 2),
    "text":       text[:200]   # Pehle 200 chars
}))