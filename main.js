//this creates a list of favorite singers using a JSON array
const favoriteSingers = [{
        name: "Pitbull",
        dob: "01/15/1981",
        bestSongs: "Time of Our Lives"
    },
    {
        name: "HUNTR/X",
        dob: "08/23/2025",
        bestSongs: "Golden, Takedown"
    },
    {
        name: "Park Byeong Hoon",
        dob: "UNKNOWN",
        bestSongs: "Cure, Nowhere"
    },
    {
        name: "Sabrina Carpenter",
        dob: "05/11/1999",
        bestSongs: "Taste, Espresso"
    }
];

//finds the table body in the HTML
const tableBody = document.getElementById("singer-table-body");

//loops thru each singer and creates a new row in the table
favoriteSingers.forEach(function(singer) {
    //creates a new table row
    const row = document.createElement("tr");

    //creates and fill each column for the row
    const nameCell = document.createElement("td");
    nameCell.textContent = singer.name;

    const dobCell = document.createElement("td");
    dobCell.textContent = singer.dob;

    const songsCell = document.createElement("td");
    songsCell.textContent = singer.bestSongs;

    //adds all cells to the row
    row.appendChild(nameCell);
    row.appendChild(dobCell);
    row.appendChild(songsCell);

    //adds the row to the table body
    tableBody.appendChild(row);
});