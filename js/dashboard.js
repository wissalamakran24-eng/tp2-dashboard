const graphiqueInscriptions = document.querySelector("#graph-inscriptions");

new Chart(graphiqueInscriptions, {
    type: "line",

    data: {
        labels: ["Sept.", "Oct.", "Nov.", "Déc."],

        datasets: [{
            label: "Inscriptions",
            data: [32, 45, 28, 19],
            borderColor: "#4f46e5",
            backgroundColor: "rgba(79, 70, 229, 0.15)",
            tension: 0.4,
            fill: true
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});


// Graphique de répartition par filière
const graphiqueFilieres = document.querySelector("#graph-filieres");

new Chart(graphiqueFilieres, {
    type: "doughnut",

    data: {
        labels: ["Informatique", "Réseaux", "Génie Logiciel", "Data Science"],

        datasets: [{
            label: "Étudiants",
            data: [40, 25, 35, 24],
            backgroundColor: [
                "#4f46e5",
                "#06b6d4",
                "#f59e0b",
                "#10b981"
            ],
            borderWidth: 2
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});