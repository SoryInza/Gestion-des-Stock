const API = "http://127.0.0.1:8000/api";

async function chargerProduits(){

    const response = await fetch(
        `${API}/produits`
    );

    const produits = await response.json();

    afficherProduits(produits);
}

function afficherProduits(produits){

    const div = document.getElementById(
        "liste-produits"
    );

    div.innerHTML = "";

    produits.forEach(p => {

        div.innerHTML += `

            <div class="card ${p.en_alerte ? 'alert' : ''}">

                <h3>${p.nom}</h3>

                <p>SKU : ${p.sku}</p>

                <p>Prix : ${p.prix_unitaire} FCFA</p>

                <p>Stock : ${p.quantite_stock}</p>

                <p>Alerte : ${p.en_alerte}</p>

                <button onclick="ajouterStock(${p.id})">
                    +10
                </button>

            </div>
        `;
    });
}

async function ajouterStock(id){

    await fetch(
        `${API}/produits/${id}/stock`,
        {
            method:'PATCH',

            headers:{
                'Content-Type':'application/json'
            },

            body: JSON.stringify({
                delta:10
            })
        }
    );

    chargerProduits();
}