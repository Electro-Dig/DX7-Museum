import os
import requests
from bs4 import BeautifulSoup
import trafilatura
from markdownify import markdownify as md
import re
import time

HUB_URL = "http://43.159.132.70/dx7-museum/verify-hub.html"
OUTPUT_DIR = r"C:\Users\yunlo\OneDrive\001-Project\杂项工具\DX7\docs\raw_material"

def get_links_from_hub():
    print(f"Fetching hub links from {HUB_URL}...")
    try:
        response = requests.get(HUB_URL, timeout=15)
        response.raise_for_status()
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Look for all links in the page
        links = []
        for a in soup.find_all('a', href=True):
            href = a['href']
            # Exclude self-references and non-http links
            if href.startswith('http') and "43.159.132.70" not in href:
                links.append(href)
        
        # De-duplicate while preserving order
        unique_links = []
        for link in links:
            if link not in unique_links:
                unique_links.append(link)
        
        print(f"Found {len(unique_links)} potential links.")
        return unique_links
    except Exception as e:
        print(f"Error fetching hub: {e}")
        return []

def clean_filename(url, index):
    # Create a safe filename from URL
    domain = url.split("//")[-1].split("/")[0].replace("www.", "")
    path_suffix = url.split("/")[-1].split("?")[0]
    if not path_suffix or len(path_suffix) < 3:
        path_suffix = "index"
    
    name = f"{index:02d}_{domain}_{path_suffix}"
    name = re.sub(r'[^\w\-]', '_', name)
    return name[:60] + ".md"

def fetch_and_save_full_content(url, index):
    filename = clean_filename(url, index)
    filepath = os.path.join(OUTPUT_DIR, filename)
    
    print(f"[{index}] Processing: {url}")
    
    try:
        # Use trafilatura for high-quality content extraction
        downloaded = trafilatura.fetch_url(url)
        if not downloaded:
            # Fallback for some sites
            headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
            res = requests.get(url, headers=headers, timeout=20)
            res.raise_for_status()
            downloaded = res.text
            
        content = trafilatura.extract(downloaded, include_comments=False, include_tables=True, no_fallback=False)
        
        if not content:
            # Last resort: raw markdownify of the body
            soup = BeautifulSoup(downloaded, 'html.parser')
            for tag in soup(["script", "style", "nav", "footer", "header"]):
                tag.decompose()
            content = md(str(soup.body))

        if content:
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(f"# RAW DATA: {url}\n")
                f.write(f"Source: {url}\n")
                f.write(f"Fetched: {time.strftime('%Y-%m-%d %H:%M:%S')}\n\n")
                f.write(content)
            print(f"  Successfully saved to {filename} ({len(content)} chars)")
            return True
        else:
            print(f"  Failed to extract meaningful content from {url}")
            return False
            
    except Exception as e:
        print(f"  Error processing {url}: {e}")
        return False

def log(msg):
    print(msg)
    with open("crawl_log.txt", "a", encoding="utf-8") as f:
        f.write(f"{time.strftime('%Y-%m-%d %H:%M:%S')} - {msg}\n")

def main():
    if not os.path.exists(OUTPUT_DIR):
        os.makedirs(OUTPUT_DIR)
    
    # Reset log
    with open("crawl_log.txt", "w", encoding="utf-8") as f:
        f.write("Crawler Started\n")
        
    links = get_links_from_hub()
    log(f"Found {len(links)} total unique links.")
    
    for i, link in enumerate(links):
        filename = clean_filename(link, i)
        filepath = os.path.join(OUTPUT_DIR, filename)

        if os.path.exists(filepath) and os.path.getsize(filepath) > 1000:
            log(f"[{i}] Skipping existing: {filename}")
            continue
            
        if link.lower().endswith('.pdf'):
            log(f"[{i}] Skipping PDF: {link}")
            continue

        log(f"[{i}] Processing: {link}")
        success = fetch_and_save_full_content(link, i)
        if success:
            log(f"  Done: {filename}")
        else:
            log(f"  Failed: {link}")
        time.sleep(1)

if __name__ == "__main__":
    main()
