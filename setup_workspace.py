import os
import sys
import urllib.request
import zipfile
import subprocess
import shutil

WORKSPACE_DIR = os.path.abspath(os.path.dirname(__file__))
NODE_ZIP_URL = "https://nodejs.org/dist/v20.18.0/node-v20.18.0-win-x64.zip"
NODE_ZIP_PATH = os.path.join(WORKSPACE_DIR, "node-v20.18.0-win-x64.zip")
NODE_EXTRACT_DIR = os.path.join(WORKSPACE_DIR, "node-portable")

def log(message):
    print(f"[SETUP] {message}")

def download_node():
    if os.path.exists(NODE_EXTRACT_DIR):
        log("Node.js portable folder already exists, skipping download.")
        return
    
    if not os.path.exists(NODE_ZIP_PATH):
        log(f"Downloading Node.js portable zip from {NODE_ZIP_URL}...")
        try:
            urllib.request.urlretrieve(NODE_ZIP_URL, NODE_ZIP_PATH)
            log("Node.js download completed successfully.")
        except Exception as e:
            log(f"Failed to download Node.js: {e}")
            sys.exit(1)
    else:
        log("Node.js zip already exists locally.")

    log("Extracting Node.js zip...")
    try:
        with zipfile.ZipFile(NODE_ZIP_PATH, 'r') as zip_ref:
            zip_ref.extractall(WORKSPACE_DIR)
        
        # Rename the extracted folder to 'node-portable' for convenience
        extracted_name = "node-v20.18.0-win-x64"
        extracted_path = os.path.join(WORKSPACE_DIR, extracted_name)
        if os.path.exists(extracted_path):
            if os.path.exists(NODE_EXTRACT_DIR):
                shutil.rmtree(NODE_EXTRACT_DIR)
            os.rename(extracted_path, NODE_EXTRACT_DIR)
            log(f"Extracted and renamed to {NODE_EXTRACT_DIR}")
        
        # Clean up the zip file
        os.remove(NODE_ZIP_PATH)
        log("Cleaned up Node.js zip file.")
    except Exception as e:
        log(f"Failed to extract Node.js zip: {e}")
        sys.exit(1)

def setup_python_venv():
    backend_dir = os.path.join(WORKSPACE_DIR, "backend")
    os.makedirs(backend_dir, exist_ok=True)
    venv_dir = os.path.join(backend_dir, "venv")
    
    if os.path.exists(venv_dir):
        log("Python virtual environment already exists, skipping creation.")
        return
    
    log("Creating Python virtual environment in backend/venv...")
    try:
        subprocess.check_call([sys.executable, "-m", "venv", venv_dir])
        log("Virtual environment created.")
    except Exception as e:
        log(f"Failed to create virtual environment: {e}")
        sys.exit(1)

def main():
    log("Starting workspace setup...")
    download_node()
    setup_python_venv()
    log("Phase 1 setup complete! Node.js is ready in 'node-portable'.")

if __name__ == "__main__":
    main()
