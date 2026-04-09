let books = [];
const form = document.getElementById('book-form');
const dataList = document.getElementById('data-list');
const submitBtn = document.getElementById('submit-btn');

function renderData() {
    dataList.innerHTML = '';
    books.forEach((book, index) => {
        dataList.innerHTML += `
            <tr>
                <td>${book.id}</td>
                <td>${book.name}</td>
                <td>${book.title}</td>
                <td>
                    <button class="btn-edit" onclick="editData(${index})">Edit</button>
                    <button class="btn-delete" onclick="deleteData(${index})">Hapus</button>
                </td>
            </tr>`;
    });
}


form.addEventListener('submit', (e) => {
    e.preventDefault();
    
   
    const id = document.getElementById('no-pinjam').value.trim();
    const name = document.getElementById('nama-peminjam').value.trim();
    const title = document.getElementById('judul-buku').value.trim();
    const editIndex = document.getElementById('edit-index').value;

    
    if (!/^\d+$/.test(id)) {

        return; 
    }

   
    if (editIndex === "") {
 
        const isDuplicate = books.some(book => book.id === id);
        if (isDuplicate) {
            alert("No. Pinjam sudah ada!");
            return;
        }
        books.push({ id, name, title }); 
    } else {
     
        books[editIndex] = { id, name, title }; 
        document.getElementById('edit-index').value = "";
        submitBtn.innerText = "Simpan Data";
    }

    form.reset();
    renderData();
});


function deleteData(index) {
    if (confirm("Hapus data ini?")) {
        books.splice(index, 1);
        renderData();
    }
}


function editData(index) {
    const book = books[index];
    document.getElementById('no-pinjam').value = book.id;
    document.getElementById('nama-peminjam').value = book.name;
    document.getElementById('judul-buku').value = book.title;
    document.getElementById('edit-index').value = index;
    submitBtn.innerText = "Update Data";
}
