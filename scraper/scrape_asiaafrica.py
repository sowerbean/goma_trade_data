import os
import requests
import pandas as pd
from bs4 import BeautifulSoup

BASE_URL = "https://asiafricadrc.dussoft.com/trackwarehouse/{}"
START_NUM = 676
END_NUM = 677
SHORTLIST_FILE = "shortlist.csv"

# Destination to last column headers
target_headers = [
    "Destination", "GOODS", "PKGS", "CBM", "KGS", "SUPPLIER",
    "TEL NO.", "BRAND", "OFF LOADING FEE", "Mark"
]

# Load shortlist if exists
if os.path.exists(SHORTLIST_FILE):
    shortlist_df = pd.read_csv(SHORTLIST_FILE)
else:
    shortlist_df = pd.DataFrame(columns=target_headers)

for number in range(START_NUM, END_NUM + 1):
    url = BASE_URL.format(number)
    print(f"Checking {url}...")
    try:
        response = requests.get(url, timeout=10)
        soup = BeautifulSoup(response.text, "html.parser")
        table = soup.find("table")

        if not table:
            continue

        # Extract headers
        headers = [th.get_text(strip=True) for th in table.find("tr").find_all("th")]

        # Parse rows
        rows_data = []
        for row in table.find_all("tr")[1:]:
            cols = [td.get_text(strip=True) for td in row.find_all("td")]
            if len(cols) != len(headers):
                continue
            rows_data.append(cols)

        if not rows_data:
            continue

        # Create full DataFrame and save it as {number}.csv
        df_full = pd.DataFrame(rows_data, columns=headers)
        df_full.to_csv(f"{number}.csv", index=False)

        # Filter only Destination -> end
        if "Destination" in df_full.columns:
            dest_index = df_full.columns.get_loc("Destination")
            df_short = df_full.iloc[:, dest_index:]
            df_short.columns = target_headers  # Normalize headers

            for _, row in df_short.iterrows():
                tel_no = row["TEL NO."]
                if tel_no not in shortlist_df["TEL NO."].values:
                    shortlist_df.loc[len(shortlist_df)] = row

            # Save shortlist after each update
            shortlist_df.to_csv(SHORTLIST_FILE, index=False)

    except Exception as e:
        print(f"Error on {url}: {e}")
