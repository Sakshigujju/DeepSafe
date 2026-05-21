#!/bin/bash

# Script to download model weights for DeepSafe
# Usage: ./scripts/download_weights.sh

echo "Downloading DeepSafe Model Weights..."

# Directory setup
mkdir -p models/image/wavelet_clip_detection/model_code/weights

# Wavelet-CLIP Weights
echo "------------------------------------------------"
echo "Checking Wavelet-CLIP weights..."
if [ -f "models/image/wavelet_clip_detection/model_code/weights/clip_wavelet_best.pth" ]; then
    echo "Wavelet-CLIP weights already exist."
else
    echo "Please download 'clip_wavelet_best.pth' manually from the official repository or Google Drive."
    echo "Link: https://drive.google.com/drive/folders/1Z7pH9KPQbx1TrMqap2y9Op6OUO9SHP_D"
    echo "Place it in: models/image/wavelet_clip_detection/model_code/weights/"
fi

echo "------------------------------------------------"
echo "Download check complete."
