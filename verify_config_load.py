import sys
import os

# Add current directory to path so we can import deepsafe_utils
sys.path.append(os.getcwd())

from deepsafe_utils.config_manager import ConfigManager


def verify_config():
    cm = ConfigManager()
    if not cm.is_config_loaded_successfully():
        print("Failed to load config.")
        sys.exit(1)

    print("Config loaded successfully.")
    print(f"Supported media types: {list(cm.get('media_types', {}).keys())}")

    # Verify image models are configured
    image_models = cm.get_model_endpoints("image")
    print(f"Configured Image Models: {list(image_models.keys())}")

    if image_models:
        print("SUCCESS: Image models are configured.")
    else:
        print("FAILURE: No image models configured.")


if __name__ == "__main__":
    verify_config()
