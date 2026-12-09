window.CODING_LESSON = {
  "title": "Τελεστές",
  "category": "Operators",
  "blocks": [
    {
      "id": "random",
      "name": "Pick Random Number",
      "label": "Τυχαίος αριθμός",
      "description": "Επιστρέφει τυχαίο αριθμό μεταξύ δύο ορίων, συμπεριλαμβανομένων των ορίων. Αν ένα όριο είναι δεκαδικό, επιστρέφει δεκαδικό.",
      "params": "Κάτω και άνω όριο",
      "example": "Στην εικόνα: τυχαίος ακέραιος από 1 έως 10.",
      "source": 21,
      "image": "images/random.webp",
      "kind": "Αριθμητικές πράξεις"
    },
    {
      "id": "plus",
      "name": "Plus",
      "label": "Πρόσθεση",
      "description": "Προσθέτει δύο τιμές και επιστρέφει το άθροισμα.",
      "params": "Δύο αριθμοί",
      "example": "3 + 5 = 8.",
      "source": 21,
      "image": "images/plus.webp",
      "kind": "Αριθμητικές πράξεις"
    },
    {
      "id": "minus",
      "name": "Minus",
      "label": "Αφαίρεση",
      "description": "Αφαιρεί τη δεύτερη τιμή από την πρώτη.",
      "params": "Δύο αριθμοί",
      "example": "9 − 4 = 5.",
      "source": 21,
      "image": "images/minus.webp",
      "kind": "Αριθμητικές πράξεις"
    },
    {
      "id": "multiply",
      "name": "Multiply",
      "label": "Πολλαπλασιασμός",
      "description": "Πολλαπλασιάζει δύο τιμές.",
      "params": "Δύο αριθμοί",
      "example": "3 × 4 = 12.",
      "source": 21,
      "image": "images/multiply.webp",
      "kind": "Αριθμητικές πράξεις"
    },
    {
      "id": "divide",
      "name": "Divide",
      "label": "Διαίρεση",
      "description": "Διαιρεί την πρώτη τιμή με τη δεύτερη.",
      "params": "Διαιρετέος · διαιρέτης (όχι μηδέν)",
      "example": "12 ÷ 3 = 4.",
      "source": 21,
      "image": "images/divide.webp",
      "kind": "Αριθμητικές πράξεις"
    },
    {
      "id": "less",
      "name": "Less Than",
      "label": "Μικρότερο από",
      "description": "Επιστρέφει αληθές αν η πρώτη τιμή είναι μικρότερη από τη δεύτερη, αλλιώς ψευδές.",
      "params": "Δύο τιμές",
      "example": "90 < 100: αληθές.",
      "source": 22,
      "image": "images/less.webp",
      "kind": "Συγκρίσεις"
    },
    {
      "id": "equal",
      "name": "Equal",
      "label": "Ίσο με",
      "description": "Επιστρέφει αληθές αν οι δύο τιμές είναι ίσες, αλλιώς ψευδές.",
      "params": "Δύο τιμές",
      "example": "100 = 100: αληθές.",
      "source": 22,
      "image": "images/equal.webp",
      "kind": "Συγκρίσεις"
    },
    {
      "id": "greater",
      "name": "Greater Than",
      "label": "Μεγαλύτερο από",
      "description": "Επιστρέφει αληθές αν η πρώτη τιμή είναι μεγαλύτερη από τη δεύτερη, αλλιώς ψευδές.",
      "params": "Δύο τιμές",
      "example": "110 > 100: αληθές.",
      "source": 22,
      "image": "images/greater.webp",
      "kind": "Συγκρίσεις"
    },
    {
      "id": "and",
      "name": "And",
      "label": "Λογικό ΚΑΙ",
      "description": "Συνδυάζει δύο συνθήκες με ΚΑΙ. Το αποτέλεσμα είναι αληθές μόνο όταν ισχύουν και οι δύο.",
      "params": "Δύο συνθήκες",
      "example": "Κόκκινο ΚΑΙ απόσταση μικρότερη από 10 cm.",
      "source": 22,
      "image": "images/and.webp",
      "kind": "Λογική"
    },
    {
      "id": "or",
      "name": "Or",
      "label": "Λογικό Ή",
      "description": "Συνδυάζει δύο συνθήκες με Ή. Το αποτέλεσμα είναι αληθές όταν ισχύει τουλάχιστον μία.",
      "params": "Δύο συνθήκες",
      "example": "Κόκκινο Ή πατημένο κουμπί.",
      "source": 22,
      "image": "images/or.webp",
      "kind": "Λογική"
    },
    {
      "id": "not",
      "name": "Not",
      "label": "Λογικό ΟΧΙ",
      "description": "Αντιστρέφει την τιμή αληθές ή ψευδές μιας συνθήκης.",
      "params": "Μία συνθήκη",
      "example": "ΟΧΙ αληθές = ψευδές.",
      "source": 23,
      "image": "images/not.webp",
      "kind": "Λογική"
    },
    {
      "id": "between",
      "name": "Is Between",
      "label": "Έλεγχος διαστήματος",
      "description": "Ελέγχει αν η πρώτη τιμή βρίσκεται μεταξύ των δύο ορίων, συμπεριλαμβανομένων των ορίων.",
      "params": "Τιμή · κάτω όριο · άνω όριο",
      "example": "Το 0 βρίσκεται μεταξύ −10 και 10.",
      "source": 23,
      "image": "images/between.webp",
      "kind": "Συγκρίσεις"
    },
    {
      "id": "join",
      "name": "Join Strings",
      "label": "Ένωση κειμένων",
      "description": "Ενώνει δύο κείμενα χωρίς να προσθέτει αυτόματα κενό.",
      "params": "Δύο κείμενα",
      "example": "apple και banana → applebanana.",
      "source": 23,
      "image": "images/join.webp",
      "kind": "Κείμενο"
    },
    {
      "id": "letter",
      "name": "Letter of String",
      "label": "Χαρακτήρας κειμένου",
      "description": "Επιστρέφει τον χαρακτήρα που βρίσκεται στη συγκεκριμένη θέση του κειμένου.",
      "params": "Θέση · κείμενο",
      "example": "Ο πρώτος χαρακτήρας του apple είναι a.",
      "source": 23,
      "image": "images/letter.webp",
      "kind": "Κείμενο"
    },
    {
      "id": "length",
      "name": "Length of String",
      "label": "Μήκος κειμένου",
      "description": "Επιστρέφει το πλήθος των χαρακτήρων του κειμένου.",
      "params": "Κείμενο",
      "example": "Το apple έχει 5 χαρακτήρες.",
      "source": 23,
      "image": "images/length.webp",
      "kind": "Κείμενο"
    },
    {
      "id": "contains",
      "name": "String Contains",
      "label": "Περιέχει χαρακτήρα;",
      "description": "Επιστρέφει αληθές όταν το κείμενο περιέχει τον καθορισμένο χαρακτήρα.",
      "params": "Κείμενο · χαρακτήρας",
      "example": "Το apple περιέχει a: αληθές.",
      "source": 23,
      "image": "images/contains.webp",
      "kind": "Κείμενο"
    },
    {
      "id": "mod",
      "name": "Mod",
      "label": "Υπόλοιπο διαίρεσης",
      "description": "Επιστρέφει το υπόλοιπο της διαίρεσης. Για θετικό διαιρέτη, το υπόλοιπο δεν είναι αρνητικό.",
      "params": "Διαιρετέος · διαιρέτης",
      "example": "10 mod 3 = 1. Στην πηγή: −10 mod 3 = 2.",
      "source": 24,
      "image": "images/mod.webp",
      "kind": "Αριθμητικές πράξεις"
    },
    {
      "id": "round",
      "name": "Round",
      "label": "Στρογγυλοποίηση",
      "description": "Στρογγυλοποιεί στον πλησιέστερο ακέραιο. Για θετικές τιμές, το δεκαδικό μέρος από 0,5 και πάνω στρογγυλοποιείται προς τα πάνω.",
      "params": "Αριθμός",
      "example": "3,6 → 4.",
      "source": 24,
      "image": "images/round.webp",
      "kind": "Μαθηματικές συναρτήσεις"
    },
    {
      "id": "math",
      "name": "Math Functions",
      "label": "Μαθηματικές συναρτήσεις",
      "description": "Εφαρμόζει την επιλεγμένη μαθηματική συνάρτηση σε έναν αριθμό και επιστρέφει το αποτέλεσμα.",
      "params": "Συνάρτηση · αριθμός",
      "example": "Στην εικόνα: abs, π.χ. abs(−7) = 7.",
      "source": 24,
      "image": "images/math.webp",
      "kind": "Μαθηματικές συναρτήσεις"
    }
  ],
  "questions": [
    {
      "type": "block",
      "q": "Ποιο block επιλέγει τυχαίο αριθμό μεταξύ δύο ορίων;",
      "options": [
        "plus",
        "random",
        "round",
        "mod"
      ],
      "answer": 1,
      "why": "Το Pick Random Number επιλέγει τυχαία τιμή μέσα στα όρια."
    },
    {
      "type": "text",
      "q": "Ποιο είναι το αποτέλεσμα της πρόσθεσης 6 + 4;",
      "options": [
        "2",
        "24",
        "10",
        "6"
      ],
      "answer": 2,
      "why": "Το Plus προσθέτει τις δύο τιμές.",
      "context": [
        "plus"
      ]
    },
    {
      "type": "block",
      "q": "Ποιο block υπολογίζει το υπόλοιπο της διαίρεσης;",
      "options": [
        "divide",
        "minus",
        "multiply",
        "mod"
      ],
      "answer": 3,
      "why": "Το Mod επιστρέφει το υπόλοιπο."
    },
    {
      "type": "text",
      "q": "Αν η πρώτη τιμή είναι 90, τι επιστρέφει η συνθήκη της εικόνας;",
      "options": [
        "Αληθές",
        "Ψευδές",
        "100",
        "90"
      ],
      "answer": 0,
      "why": "Το 90 είναι μικρότερο από 100.",
      "context": [
        "less"
      ]
    },
    {
      "type": "text",
      "q": "Με το And, πότε είναι αληθές το αποτέλεσμα;",
      "options": [
        "Όταν ισχύει μόνο η πρώτη",
        "Όταν ισχύουν και οι δύο συνθήκες",
        "Όταν δεν ισχύει καμία",
        "Πάντα"
      ],
      "answer": 1,
      "why": "Το ΚΑΙ απαιτεί να ισχύουν και οι δύο συνθήκες.",
      "context": [
        "and"
      ]
    },
    {
      "type": "text",
      "q": "Η πρώτη συνθήκη είναι ψευδής και η δεύτερη αληθής. Τι επιστρέφει το Or;",
      "options": [
        "Ψευδές",
        "0",
        "Αληθές",
        "Κενό"
      ],
      "answer": 2,
      "why": "Το Ή απαιτεί τουλάχιστον μία αληθή συνθήκη.",
      "context": [
        "or"
      ]
    },
    {
      "type": "block",
      "q": "Ποιο block αντιστρέφει μια συνθήκη;",
      "options": [
        "equal",
        "and",
        "greater",
        "not"
      ],
      "answer": 3,
      "why": "Το Not αντιστρέφει την τιμή αληθές/ψευδές."
    },
    {
      "type": "text",
      "q": "Αν αλλάξουμε την πρώτη τιμή σε 10, τι θα επιστρέψει το Is Between με όρια −10 και 10;",
      "options": [
        "Αληθές",
        "Ψευδές",
        "−10",
        "20"
      ],
      "answer": 0,
      "why": "Τα δύο όρια συμπεριλαμβάνονται στο διάστημα.",
      "context": [
        "between"
      ]
    },
    {
      "type": "text",
      "q": "Τι επιστρέφει το block της εικόνας;",
      "options": [
        "apple banana",
        "applebanana",
        "bananaapple",
        "apple"
      ],
      "answer": 1,
      "why": "Το Join Strings ενώνει τα κείμενα χωρίς αυτόματο κενό.",
      "context": [
        "join"
      ]
    },
    {
      "type": "text",
      "q": "Ποιος είναι ο πλησιέστερος ακέραιος στο 3,6;",
      "options": [
        "3",
        "3,5",
        "4",
        "6"
      ],
      "answer": 2,
      "why": "Το Round στρογγυλοποιεί στον πλησιέστερο ακέραιο.",
      "context": [
        "round"
      ]
    }
  ]
};
