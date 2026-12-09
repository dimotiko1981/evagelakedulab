window.CODING_LESSON = {
  "title": "Οθόνη",
  "category": "Display",
  "blocks": [
    {
      "id": "background",
      "name": "Display Background",
      "label": "Εμφάνιση εικόνας φόντου",
      "description": "Εμφανίζει μια εικόνα που επιλέγεται από τη λίστα διαθέσιμων εικόνων του λογισμικού.",
      "params": "Αριθμητική είσοδος για την επιλογή εικόνας. Η πηγή δεν δίνει αντιστοίχιση αριθμών και εικόνων.",
      "example": "Επίλεξε μια διαθέσιμη εικόνα για το φόντο της παρουσίασης του ρομπότ σου.",
      "source": 4,
      "image": "images/background.webp",
      "kind": "Display Blocks"
    },
    {
      "id": "display",
      "name": "Display Block",
      "label": "Εμφάνιση αριθμού ή κειμένου",
      "description": "Ανοίγει την περιοχή προβολής στην οθόνη του λογισμικού. Εκεί εμφανίζονται αριθμοί ή κείμενο.",
      "params": "Τιμή προς εμφάνιση: αριθμός ή κείμενο.",
      "example": "Εμφάνισε τον αριθμό 0 πριν ξεκινήσει η καταμέτρηση.",
      "source": 5,
      "image": "images/display.webp",
      "kind": "Display Blocks"
    },
    {
      "id": "add",
      "name": "Add to Display",
      "label": "Πρόσθεση στην εμφανιζόμενη τιμή",
      "description": "Προσθέτει μια ποσότητα στον αριθμό που εμφανίζεται ήδη στην οθόνη.",
      "params": "Αριθμός που θέλουμε να προσθέσουμε. Με πάτημα στο block αλλάζουμε μαθηματική πράξη.",
      "example": "Αν εμφανίζεται 3 και προσθέσεις 2, θα εμφανιστεί 5.",
      "source": 5,
      "image": "images/add.webp",
      "kind": "Display Blocks"
    },
    {
      "id": "subtract",
      "name": "Subtract from Display",
      "label": "Αφαίρεση από την εμφανιζόμενη τιμή",
      "description": "Αφαιρεί μια ποσότητα από τον αριθμό που εμφανίζεται στην οθόνη.",
      "params": "Αριθμός που θέλουμε να αφαιρέσουμε. Με πάτημα στο block αλλάζουμε μαθηματική πράξη.",
      "example": "Αν εμφανίζεται 8 και αφαιρέσεις 3, θα εμφανιστεί 5.",
      "source": 5,
      "image": "images/subtract.webp",
      "kind": "Display Blocks"
    },
    {
      "id": "multiply",
      "name": "Multiply Display",
      "label": "Πολλαπλασιασμός εμφανιζόμενης τιμής",
      "description": "Πολλαπλασιάζει τον αριθμό που εμφανίζεται στην οθόνη με έναν καθορισμένο αριθμό.",
      "params": "Αριθμός με τον οποίο θέλουμε να πολλαπλασιάσουμε. Με πάτημα στο block αλλάζουμε μαθηματική πράξη.",
      "example": "Αν εμφανίζεται 4 και πολλαπλασιάσεις επί 3, θα εμφανιστεί 12.",
      "source": 5,
      "image": "images/multiply.webp",
      "kind": "Display Blocks"
    },
    {
      "id": "divide",
      "name": "Divide Display",
      "label": "Διαίρεση εμφανιζόμενης τιμής",
      "description": "Διαιρεί τον αριθμό που εμφανίζεται στην οθόνη με έναν άλλο αριθμό.",
      "params": "Αριθμός με τον οποίο θέλουμε να διαιρέσουμε. Με πάτημα στο block αλλάζουμε μαθηματική πράξη.",
      "example": "Αν εμφανίζεται 12 και διαιρέσεις με 3, θα εμφανιστεί 4.",
      "source": 5,
      "image": "images/divide.webp",
      "kind": "Display Blocks"
    },
    {
      "id": "closed",
      "name": "Display Closed",
      "label": "Κλείσιμο περιοχής προβολής",
      "description": "Κλείνει την περιοχή προβολής στην οθόνη του λογισμικού.",
      "params": "Με πάτημα στο block αλλάζουμε το μέγεθος της περιοχής προβολής.",
      "example": "Κλείσε την περιοχή προβολής μετά την παρουσίαση του αποτελέσματος.",
      "source": 5,
      "image": "images/closed.webp",
      "kind": "Display Blocks"
    },
    {
      "id": "medium",
      "name": "Display Medium Size",
      "label": "Μεσαίο μέγεθος προβολής",
      "description": "Ρυθμίζει την περιοχή προβολής σε μεσαίο μέγεθος.",
      "params": "Με πάτημα στο block αλλάζουμε το μέγεθος της προβολής.",
      "example": "Χρησιμοποίησε μεσαίο μέγεθος για να προβάλλεις ένα αποτέλεσμα.",
      "source": 6,
      "image": "images/medium.webp",
      "kind": "Display Blocks"
    },
    {
      "id": "full",
      "name": "Display Full Size",
      "label": "Πλήρες μέγεθος προβολής",
      "description": "Ρυθμίζει την περιοχή προβολής σε πλήρες μέγεθος.",
      "params": "Με πάτημα στο block αλλάζουμε το μέγεθος της προβολής.",
      "example": "Χρησιμοποίησε πλήρες μέγεθος για την παρουσίαση μιας εικόνας.",
      "source": 6,
      "image": "images/full.webp",
      "kind": "Display Blocks"
    }
  ],
  "questions": [
    {
      "type": "text",
      "q": "Ποιο block εμφανίζει μια εικόνα από τη λίστα του λογισμικού;",
      "options": [
        "Display Background",
        "Display Block",
        "Display Closed"
      ],
      "answer": 0,
      "why": "Το Display Background επιλέγει εικόνα με αριθμητική είσοδο.",
      "context": [
        "background"
      ]
    },
    {
      "type": "text",
      "q": "Θέλεις να εμφανίσεις τον αριθμό 7 ή τη λέξη «Έτοιμος». Ποιο block χρησιμοποιείς;",
      "options": [
        "Display Closed",
        "Display Block",
        "Divide Display"
      ],
      "answer": 1,
      "why": "Το Display Block ανοίγει την περιοχή προβολής αριθμών ή κειμένου.",
      "context": [
        "display"
      ]
    },
    {
      "type": "text",
      "q": "Στην οθόνη εμφανίζεται 5. Τι θα δείξει το Add to Display με είσοδο 3;",
      "options": [
        "2",
        "15",
        "8"
      ],
      "answer": 2,
      "why": "Προσθέτουμε 3 στο 5: 5 + 3 = 8.",
      "context": [
        "add"
      ]
    },
    {
      "type": "text",
      "q": "Στην οθόνη εμφανίζεται 9. Τι θα δείξει το Subtract from Display με είσοδο 4;",
      "options": [
        "5",
        "13",
        "36"
      ],
      "answer": 0,
      "why": "Αφαιρούμε 4 από το 9: 9 − 4 = 5.",
      "context": [
        "subtract"
      ]
    },
    {
      "type": "text",
      "q": "Στην οθόνη εμφανίζεται 6. Τι θα δείξει το Multiply Display με είσοδο 2;",
      "options": [
        "8",
        "12",
        "3"
      ],
      "answer": 1,
      "why": "Πολλαπλασιάζουμε 6 επί 2: 6 × 2 = 12.",
      "context": [
        "multiply"
      ]
    },
    {
      "type": "text",
      "q": "Στην οθόνη εμφανίζεται 15. Τι θα δείξει το Divide Display με είσοδο 3;",
      "options": [
        "12",
        "45",
        "5"
      ],
      "answer": 2,
      "why": "Διαιρούμε 15 με 3: 15 ÷ 3 = 5.",
      "context": [
        "divide"
      ]
    },
    {
      "type": "text",
      "q": "Ποια εντολή κλείνει την περιοχή προβολής;",
      "options": [
        "Display Closed",
        "Display Medium Size",
        "Display Background"
      ],
      "answer": 0,
      "why": "Το Display Closed κλείνει την περιοχή προβολής.",
      "context": [
        "closed"
      ]
    },
    {
      "type": "text",
      "q": "Ποια εντολή ρυθμίζει την περιοχή προβολής σε μεσαίο μέγεθος;",
      "options": [
        "Display Full Size",
        "Display Medium Size",
        "Display Block"
      ],
      "answer": 1,
      "why": "Το Display Medium Size επιλέγει μεσαίο μέγεθος.",
      "context": [
        "medium"
      ]
    },
    {
      "type": "text",
      "q": "Θέλεις η περιοχή προβολής να έχει πλήρες μέγεθος. Ποιο block επιλέγεις;",
      "options": [
        "Display Background",
        "Display Closed",
        "Display Full Size"
      ],
      "answer": 2,
      "why": "Το Display Full Size ρυθμίζει την προβολή σε πλήρες μέγεθος.",
      "context": [
        "full"
      ]
    },
    {
      "type": "text",
      "q": "Πώς αλλάζεις τη μαθηματική πράξη σε ένα block αριθμητικής προβολής;",
      "options": [
        "Πατάς πάνω στο block.",
        "Αλλάζεις το χρώμα του SmartHub.",
        "Κλείνεις το πρόγραμμα."
      ],
      "answer": 0,
      "why": "Η πηγή αναφέρει ότι με πάτημα στο block αλλάζει η μαθηματική πράξη.",
      "context": [
        "add",
        "subtract"
      ]
    }
  ]
};
