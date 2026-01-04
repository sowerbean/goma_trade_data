import csv

input_file = 'contact_list.csv'
output_file = 'numbers.txt'
phone_column = 'Phone number'  # Exact column header

with open(input_file, mode='r', encoding='utf-8') as csvfile:
    reader = csv.DictReader(csvfile)
    with open(output_file, mode='w', encoding='utf-8') as txtfile:
        for row in reader:
            number = row.get(phone_column, '').strip()
            # Basic check to ensure number starts with + and is all digits after +
            if number.startswith('+') and number[1:].isdigit():
                txtfile.write(number + '\n')

print(f"✅ Valid phone numbers have been written to {output_file}")