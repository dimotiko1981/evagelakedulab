window.CODING_LESSON = {
  "title": "Κίνηση",
  "category": "Movement",
  "blocks": [
    {
      "id": "move",
      "name": "Move for Duration",
      "label": "Κίνηση για καθορισμένη διάρκεια",
      "description": "Κινεί τη βάση οδήγησης εμπρός ή πίσω για καθορισμένη ποσότητα κίνησης.",
      "params": "Φορά · αριθμός · μονάδα",
      "example": "Στην εικόνα: κίνηση εμπρός για 10 cm.",
      "source": 2,
      "image": "images/move.webp",
      "kind": "Εντολή"
    },
    {
      "id": "start",
      "name": "Start Moving",
      "label": "Έναρξη συνεχούς κίνησης",
      "description": "Ξεκινά την κίνηση της βάσης οδήγησης εμπρός ή πίσω.",
      "params": "Φορά",
      "example": "Στην εικόνα: έναρξη κίνησης εμπρός. Για διακοπή χρησιμοποιούμε Stop Moving.",
      "source": 3,
      "image": "images/start.webp",
      "kind": "Εντολή"
    },
    {
      "id": "steer-duration",
      "name": "Move with Steering for Duration",
      "label": "Κίνηση με στροφή για καθορισμένη διάρκεια",
      "description": "Κινεί τη βάση για καθορισμένη διάρκεια με δυνατότητα στροφής. Η τιμή 0 δίνει ευθεία πορεία. Οι τιμές 100 και −100 προκαλούν περιστροφή επί τόπου.",
      "params": "Τιμή στροφής · αριθμός · μονάδα",
      "example": "Στην εικόνα: δεξιά 30, για 10 περιστροφές.",
      "source": 3,
      "image": "images/steer-duration.webp",
      "kind": "Εντολή"
    },
    {
      "id": "steer-start",
      "name": "Start Moving with Steering",
      "label": "Συνεχής κίνηση με στροφή",
      "description": "Ξεκινά συνεχή κίνηση της βάσης με δυνατότητα στροφής. Μεγαλύτερη απόλυτη τιμή στροφής (π.χ. ±99) δίνει πιο κλειστή καμπύλη.",
      "params": "Τιμή στροφής",
      "example": "Στην εικόνα: δεξιά 30. Με 0 η βάση κινείται ευθεία.",
      "source": 3,
      "image": "images/steer-start.webp",
      "kind": "Εντολή"
    },
    {
      "id": "stop",
      "name": "Stop Moving",
      "label": "Διακοπή κίνησης",
      "description": "Σταματά την κίνηση της βάσης φρενάροντας τους κινητήρες.",
      "params": "Δεν έχει παράμετρο",
      "example": "Χρησιμοποίησέ την για να σταματήσεις τη συνεχή κίνηση.",
      "source": 3,
      "image": "images/stop.webp",
      "kind": "Εντολή"
    },
    {
      "id": "speed",
      "name": "Set Movement Speed",
      "label": "Ρύθμιση ταχύτητας κίνησης",
      "description": "Ορίζει την ταχύτητα της βάσης οδήγησης.",
      "params": "Ταχύτητα σε %",
      "example": "Στην εικόνα: 50%.",
      "source": 3,
      "image": "images/speed.webp",
      "kind": "Εντολή"
    },
    {
      "id": "motors",
      "name": "Set Movement Motors",
      "label": "Επιλογή κινητήρων κίνησης",
      "description": "Ορίζει τις θύρες στις οποίες είναι συνδεδεμένοι οι δύο κινητήρες της βάσης οδήγησης.",
      "params": "Δύο θύρες κινητήρων",
      "example": "Στην εικόνα: A+B. Χρησιμοποιούμε δύο κινητήρες ίδιου τύπου.",
      "source": 4,
      "image": "images/motors.webp",
      "kind": "Εντολή"
    },
    {
      "id": "distance",
      "name": "Set 1 Motor Rotation to Distance Moved",
      "label": "Βαθμονόμηση απόστασης",
      "description": "Βαθμονομεί την απόσταση που διανύει η βάση ώστε οι εντολές Movement σε εκατοστά ή ίντσες να είναι ακριβείς.",
      "params": "Απόσταση ανά μία περιστροφή · μονάδα",
      "example": "Στην εικόνα: 17,5 cm ανά περιστροφή. Ρύθμισε την τιμή σύμφωνα με την πραγματική βάση.",
      "source": 4,
      "image": "images/distance.webp",
      "kind": "Εντολή"
    }
  ],
  "questions": [
    {
      "type": "block",
      "q": "Ποια εντολή ορίζει τις θύρες των δύο κινητήρων της βάσης;",
      "options": [
        "speed",
        "motors",
        "move",
        "stop"
      ],
      "answer": 1,
      "why": "Το Set Movement Motors επιλέγει τις δύο θύρες."
    },
    {
      "type": "block",
      "q": "Ποια εντολή κινεί τη βάση εμπρός για 10 cm;",
      "options": [
        "start",
        "stop",
        "move",
        "distance"
      ],
      "answer": 2,
      "why": "Το Move for Duration ορίζει συγκεκριμένη ποσότητα κίνησης, εδώ 10 cm."
    },
    {
      "type": "block",
      "q": "Ποια εντολή ξεκινά συνεχή κίνηση εμπρός ή πίσω χωρίς καθορισμένη διάρκεια;",
      "options": [
        "start",
        "move",
        "steer-duration",
        "stop"
      ],
      "answer": 0,
      "why": "Το Start Moving ξεκινά την κίνηση χωρίς παράμετρο διάρκειας."
    },
    {
      "type": "block",
      "q": "Ποια εντολή φρενάρει τους κινητήρες της βάσης;",
      "options": [
        "motors",
        "speed",
        "steer-start",
        "stop"
      ],
      "answer": 3,
      "why": "Το Stop Moving σταματά τη βάση φρενάροντας τους κινητήρες."
    },
    {
      "type": "block",
      "q": "Ποια εντολή ρυθμίζει την ταχύτητα κίνησης στο 50%;",
      "options": [
        "speed",
        "move",
        "distance",
        "motors"
      ],
      "answer": 0,
      "why": "Το Set Movement Speed ορίζει την ταχύτητα σε ποσοστό."
    },
    {
      "type": "block",
      "q": "Ποια εντολή βαθμονομεί την απόσταση που αντιστοιχεί σε μία περιστροφή κινητήρα;",
      "options": [
        "move",
        "motors",
        "distance",
        "steer-start"
      ],
      "answer": 2,
      "why": "Η βαθμονόμηση βοηθά να είναι ακριβής η κίνηση σε cm ή ίντσες."
    },
    {
      "type": "text",
      "q": "Ποια τιμή στροφής θα βάλεις για ευθεία πορεία;",
      "options": [
        "100",
        "0",
        "−100",
        "99"
      ],
      "answer": 1,
      "why": "Η τιμή στροφής 0 δίνει ευθεία πορεία.",
      "context": [
        "steer-duration"
      ]
    },
    {
      "type": "text",
      "q": "Τι θα κάνει η βάση αν η τιμή στροφής γίνει 100 ή −100;",
      "options": [
        "Θα σταματήσει",
        "Θα κινηθεί ευθεία",
        "Θα αλλάξει θύρα",
        "Θα περιστραφεί επί τόπου"
      ],
      "answer": 3,
      "why": "Οι ακραίες τιμές στροφής προκαλούν περιστροφή επί τόπου.",
      "context": [
        "steer-start"
      ]
    },
    {
      "type": "text",
      "q": "Ποιοι κινητήρες μπορούν να συγχρονιστούν με τα Movement Blocks;",
      "options": [
        "Δύο κινητήρες ίδιου τύπου",
        "Οποιοιδήποτε δύο διαφορετικού τύπου",
        "Μόνο ένας κινητήρας",
        "Ένας κινητήρας και ένας αισθητήρας"
      ],
      "answer": 0,
      "why": "Η πηγή αναφέρει ότι πρέπει να είναι ίδιου τύπου, π.χ. δύο Medium Motors."
    },
    {
      "type": "text",
      "q": "Θέλεις να ορίσεις τις θύρες, να ρυθμίσεις την ταχύτητα και έπειτα να κινηθείς για 10 cm. Ποια σειρά είναι κατάλληλη;",
      "options": [
        "Move → Set speed → Set motors",
        "Set speed → Move → Set motors",
        "Set motors → Set speed → Move",
        "Move → Set motors → Set speed"
      ],
      "answer": 2,
      "why": "Πρώτα επιλέγουμε κινητήρες, μετά ταχύτητα και τέλος την εντολή κίνησης.",
      "context": [
        "motors",
        "speed",
        "move"
      ]
    }
  ]
};
