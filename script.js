const containerPai = document.getElementById('content');

const produtos = [
    {
        nome: 'Teclado Gamer',
        preco: 100,
        descricao: 'Teclado mecânico'
    },
    {
        nome: 'Mouse Gamer',
        preco: 50,
        descricao: 'Mouse com fio'
    },
    {
        nome: 'Headset',
        preco: 150,
        descricao: 'Headset com microfone'
    },
    {
        nome: 'Monitor',
        preco: 600,
        descricao: 'Monitor Full HD'
    },
    {
        nome: 'Webcam',
        preco: 120,
        descricao: 'Webcam Full HD'
    }
];

produtos.forEach((item) => {
    containerPai.insertAdjacentHTML('beforeend', `
        <div class="produto">
            <h2>${item.nome}</h2>
            <p>Preço: R$ ${item.preco}</p>
            <p>Descrição: ${item.descricao}</p>
        </div>
    `);
});