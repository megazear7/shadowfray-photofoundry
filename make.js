$.evalFile(activeDocument.path.fullName + "/photofoundry.js");
$.evalFile(activeDocument.path.fullName + "/decks/dragonriders.js");

var cards = dragonriders.cards
//var cards = test;

photofoundry(cards, {
    columns: 1,
    rows: 1,
    clean: cards[0],
    folder: "dist/",
    mapping: mapping,
    alert: true,
    font: "Georgia"
});

function mapping(item) {
    var card = item.card;

    var newItem = {
        toggles: [],
        id: card.id,
        text: {
            name: card.name ? card.name : '',
            type: card.type ? card.type : '',
            cost: card.cost.mana[0] ? card.cost.mana[0].value + " " + card.cost.mana[0].type : '',
            rarity: card.rarity ? card.rarity : '',
            description: card.description ? card.description : '',
            ability_1_name: card.abilities && card.abilities[0] ? card.abilities[0].name : '',
            ability_1_type: card.abilities && card.abilities[0] ? card.abilities[0].ability_type : '',
            ability_1_effect: card.abilities && card.abilities[1] ? card.abilities[1].effect : '',
        },
        elements: {
        },
        print: true,
        count: item.copies
    };

    return newItem;
}
