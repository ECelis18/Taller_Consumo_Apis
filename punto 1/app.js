let contenedorGaleria = document.querySelector(".row");
let boton = document.querySelector("button");

optenerGaleria()

function optenerGaleria() {
    let url = "https://fakestoreapi.com/products/?_limit=10"

    fetch(url)
        .then((d) => d.json())
        .then((g) => {
            console.log(g);
            g.forEach((fotos) => {
                contenedorGaleria.innerHTML += `
                <div class="col-md-3 col-lg-2">
                <div class="card h-100">
                    <img src="${fotos.image}" class="card-img-top" alt="...">
                    <div class="card-body">
                    <h3 class="card-title text-warning">$${fotos.price}</h3>
                    <h6 class="card-price">${fotos.title}</h6>
                    <a href="#" class="btn btn-success">Comprar</a>
                    </div>
                </div>
            </div>`;
            });
        })
        .catch((e) => {
            console.log(e);
        })
}
