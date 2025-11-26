let shoppingList = [];
// Fungsi render list adalah mengambil data dari array dan memperbarui tampilan  
function renderList() {
    const ul = document.getElementById('itemsBelanja');
    const jumlahItem = document.getElementById('jumlahItem');
    ul.innerHTML = '';
    for (let i = 0; i < shoppingList.length; i++){ 
        const li = document.createElement('li');
        li.textContent = shoppingList[i];
        ul.appendChild(li);
    }
    jumlahItem.textContent = `Jumlah Item: ${shoppingList.length}`;
}
// fungsi tambah item adalah menambahkan item baru ke dalam array dan memperbarui tampilan
function tambahItem() {
    const input = document.getElementById('newItem');
    const item = input.value.trim();
    if (item) {
        shoppingList.push(item);
        input.value = '';
        renderList();
    }
}
// fungsi hapus item adalah menghapus item terakhir dari array dan memperbarui tampilan
function hapusItemTerakhir() {
    shoppingList.pop();
    renderList();
 }
// menginisialisasi tampilan apakah sudah benar dan siap saat tampilan dibuka
renderList();