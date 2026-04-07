function calculateReagents() {
    const quest = document.getElementById('quest-select').value;
    const qty = parseInt(document.getElementById('quantity').value) || 0;
    const list = document.getElementById('reagent-list');
    
    // Clear previous results
    list.innerHTML = "";

    if (quest === "none" || qty <= 0) {
        list.innerHTML = '<li class="placeholder">Select a valid quest and quantity.</li>';
        return;
    }

    let reagents = [];

    // Define reagent data (Per 1 Quest Turn-in)
    switch (quest) {
        case "spirit":
            reagents = [
                { name: "Vulture Gizzard", amount: 4 },
                { name: "Scorpok Pincer", amount: 2 }
            ];
            break;
        case "intellect":
            reagents = [
                { name: "Basilisk Brain", amount: 4 },
                { name: "Vulture Gizzard", amount: 2 }
            ];
            break;
        case "agility":
            reagents = [
                { name: "Scorpok Pincer", amount: 3 },
                { name: "Vulture Gizzard", amount: 2 },
                { name: "Blasted boar lung", amount: 1 }
            ];
            break;
        case "stamina":
            reagents = [
                { name: "Boar Lungs", amount: 3 },
                { name: "Scorpok Pincer", amount: 2 },
                { name: "Basilisk Brain", amount: 1 }
            ];
            break;
        case "strength":
            reagents = [
                { name: "Snickerfang Jowls", amount: 3 },
                { name: "Blasted Boar Lung", amount: 2 },
                { name: "Scorpok Pincer", amount: 1 }
            ];
            break;
    }

    // Multiply by quantity and display
    reagents.forEach(item => {
        const total = item.amount * qty;
        const li = document.createElement('li');
        li.innerHTML = `<span style="color: #372918;">&bull;</span> ${total}x ${item.name}`;
        list.appendChild(li);
    });
}