Help me write a python script to web scrape this link 
f"https://asiafricadrc.dussoft.com/trackwarehouse/{number}"
where the variable number varies from 1 to 1160
1. check if the page contains a table element. if not move on to the next page by incrementing the number variable
2. if there is a table, save the table as csv named as f"{number}.csv"
3. Here is the table's headers:
<tr>           
  <th>Ready to load</th> 
  <th>Loading Date</th>
  <th>Container NO</th>
  <th>INV NO</th>
  <th>Day in</th>
  <th>Origin warehouse</th>
  <th>Sales person</th>
  <th>LCL/FCL</th>
  <th>Marks</th>
  <th>Client</th>
  <th>TEL NO.</th>
  <th>TIN NO.</th>
  <th>Destination</th>
  <th>GOODS</th>
  <th>PKGS</th>
  <th>CBM</th>
  <th>KGS</th>
  <th>SUPPLIER</th>
  <th>TEL NO.</th>
  <th>BRAND</th>
  <th>OFF LOADING FEE</th>
  <th>Mark</th>
</tr>   
Extract all the columns starting form the one named   <th>Destination</th>  to the last one of the table.
Insert the extracted data to a .csv file name "shortlist.csv" if it exist and it doesnt exist yet create it then insert. But insert a row if and only if the <th>TEL NO.</th> data is not yet in the destination file.
4. After instering the data save the shortlist file