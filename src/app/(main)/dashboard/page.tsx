export default function Dashboard() {
  return (
    <div className="">
      <h1 className="">Catatan:</h1>
      <ul>
        <li>
          Kost
          <br />
          <br />
          <b>Tabs Product</b>
          <br />
          Table Product (ID, Image, Nama Product, Desc, Product Type, Category,
          Branch, Location, Floor, Harga, Tax, Stok, Diskon, Add Ons, Dibuat,
          Diubah, Status Product (Sold Out, Coming Soon), Status (Active /
          Inactive / ), Action (Detail, Edit, Delete))
          <br />
          <br />
          <b>Tabs Monitoring</b>
          Button Bulk Message (milih product mana yang diinfokan (Modal pesan))
          <br />
          Table (ID, Nama Product, Product Type, Category, Branch, Location,
          Floor, Customer Name, Customer Phone, Due Date, Payment Status, Action
          (Notify, Lock / Unlock Kamarnya, Edit))
          <br />
          <br />
          Rental
          <br />
          <br />
          <b>Tabs Product</b>
          <br />
          Table Product (ID, Image, Nama Product, Plate Number, Desc, Product
          Type, Category, Branch, Location, Harga, Tax, Stok, Diskon, Add Ons,
          Is Used Driver, Driver Name, Dibuat, Diubah, Status Product (Sold Out,
          Coming Soon), Status (Active / Inactive / ), Action (Detail, Edit,
          Delete))
          <br />
          <br />
          <b>Tabs Monitoring</b>
          Button Bulk Message (milih product mana yang diinfokan (Modal pesan))
          <br />
          Table (ID, Nama Product, Plate Number, Product Type, Category, Branch,
          Location, Customer Name, Customer Phone, Due Date, Is Used Driver,
          Driver Name, Payment Status, Action (Notify, Lock / Unlock Kamarnya,
          Edit))
          <br />
          <br />
          Coffee
          <br />
          <br />
          <b>Tabs Product</b>
          <br />
          Table Product (ID, Image, Nama Product, Desc, Product Type, Category,
          Branch, Location, Harga, Tax, Stok, Diskon, Add Ons (Modal dalemnya
          ada kategori nama harga ada deskripsi tiap kategori statusnya wajib
          atau nggak), Dibuat, Diubah, Status Product (Sold Out, Coming Soon),
          Status (Active / Inactive / ), Action (Detail, Edit, Delete))
          <br />
          <br />
          <b>Tabs QR Code</b>
          <br />
          Table Product (ID, Branch, Location, Room, Table, Status (Active /
          Inactive), Action (Generate QR Code, Detail, Edit, Delete))
          <br />
          <br />
          TRANSACTION
          <br />
          <br />
          <b>Tabs List Transaction</b>
          <br />
          Table (ID, Date, Invoice Number, Branch, Location, Product, Product
          Type, Description, Category, Payment Status, Total, Payment Due,
          Customer Name, Action (Print, Share, View))
        </li>
      </ul>
    </div>
  );
}
