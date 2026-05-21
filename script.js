const board = document.getElementById('board'); // Récupère l'élément HTML du plateau
const statusText = document.getElementById('status'); // Récupère le texte qui affiche le tour

let currentPlayer = 'red'; // Définit le joueur actuel = rouge
let gameOver = false; // Indique si la partie est terminée ou non

let grid = Array(6).fill().map(() => Array(7).fill(null)); // Crée une grille 6x7 remplie de vide

function updateStatus() { // Fonction qui met à jour le texte du tour
    statusText.classList.remove("status-red", "status-yellow"); // Enlève les anciennes couleurs

    if (currentPlayer === "red") { // Si c’est le joueur rouge
        statusText.classList.add("status-red"); // Ajoute la classe rouge
        statusText.textContent = "Tour : ROUGE"; // Affiche le texte rouge
    } else { // Sinon (joueur jaune)
        statusText.classList.add("status-yellow"); // Ajoute la classe jaune
        statusText.textContent = "Tour : JAUNE"; // Affiche le texte jaune
    }
}

for (let r = 0; r < 6; r++) { // Boucle sur les lignes
    for (let c = 0; c < 7; c++) { // Boucle sur les colonnes
        let cell = document.createElement('div'); // Crée une case 
        cell.className = 'cell'; // Donne la classe CSS "cell"
        cell.dataset.r = r; // Stocke la ligne dans la case
        cell.dataset.c = c; // Stocke la colonne dans la case
        cell.onclick = () => dropPiece(c); // Quand on clique, on joue dans cette colonne
        board.appendChild(cell); // Ajoute la case au plateau
    }
}

function dropPiece(col) { // Fonction pour poser un jeton dans une colonne
    if (gameOver) return; // Si la partie est finie, on ne fait rien

    for (let r = 5; r >= 0; r--) { // Parcourt la colonne du bas vers le haut
        if (!grid[r][col]) { // Si la case est vide
            grid[r][col] = currentPlayer; // Place le jeton du joueur actuel
            updateBoard(); // Met à jour l’affichage

            if (checkWin(r, col)) { // Vérifie si le joueur a gagné
                statusText.textContent = "ðŸŽ‰ " + currentPlayer.toUpperCase() + " a gagnÃ© !"; // Affiche le message de victoire
                statusText.classList.remove("status-red", "status-yellow"); // Enlève les anciennes couleurs
                statusText.classList.add(currentPlayer === "red" ? "status-red" : "status-yellow"); // Met la bonne couleur
                gameOver = true; // Termine la partie
                return; // Arrête la fonction
            }

            currentPlayer = currentPlayer === 'red' ? 'yellow' : 'red'; // Change de joueur
            updateStatus(); // Met à jour le texte
            break; // Sort de la boucle
        }
    }
}

function updateBoard() { // Fonction qui met à jour le plateau visuel
    const cells = document.querySelectorAll('.cell'); // Récupère toutes les cases
    grid.forEach((row, r) => { // Parcourt chaque ligne
        row.forEach((val, c) => { // Parcourt chaque colonne
            cells[r * 7 + c].className = 'cell' + (val ? ' ' + val : ''); // Ajoute la couleur si la case est remplie
        });
    });
}

function checkWin(r, c) { // Fonction qui vérifie si un joueur a gagné
    const player = grid[r][c]; // Récupère le joueur à cette position
    const directions = [[0, 1], [1, 0], [1, 1], [1, -1]]; // Définit les directions (horizontal, vertical, diagonales)

    for (let [dr, dc] of directions) { // Parcourt chaque direction
        let count = 1; // Compte le nombre de jetons alignés

        for (let i = 1; i < 4; i++) { // Vérifie dans un sens
            if (grid[r + dr * i]?.[c + dc * i] === player) count++; // Si même joueur, on ajoute 1
            else break; // Sinon on arrête
        }

        for (let i = 1; i < 4; i++) { // Vérifie dans l’autre sens
            if (grid[r - dr * i]?.[c - dc * i] === player) count++; // Si même joueur, on ajoute 1
            else break; // Sinon on arrête
        }

        if (count >= 4) return true; // Si 4 ou plus alignés, victoire
    }

    return false; // Sinon pas de victoire
}

function resetGame() { // Fonction pour recommencer la partie
    grid = Array(6).fill().map(() => Array(7).fill(null)); // Réinitialise la grille
    currentPlayer = 'red'; // Remet le joueur rouge au début
    gameOver = false; // Relance la partie

    const cells = document.querySelectorAll('.cell'); // Récupère toutes les cases
    cells.forEach(cell => { // Parcourt chaque case
        cell.className = 'cell'; // Réinitialise la case (vide)
    });

    updateStatus(); // Met à jour le texte du tour
}

updateStatus(); // Lance l’affichage du premier tour