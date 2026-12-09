window.CODING_LESSON = {
  "title": "Φωτισμός",
  "category": "Light",
  "blocks": [
    {
      "id": "matrix-time",
      "name": "Turn On 5x5 Light Matrix for Seconds",
      "label": "Εμφάνιση σχεδίου για ορισμένο χρόνο",
      "description": "Εμφανίζει ένα σχέδιο στην οθόνη 5×5 του Hub για καθορισμένο χρόνο. Όταν ο χρόνος τελειώσει, σβήνει τα pixels.",
      "params": "Σχέδιο · δευτερόλεπτα",
      "example": "Στην εικόνα: χαμόγελο για 2 δευτερόλεπτα.",
      "source": 4,
      "image": "images/matrix-time.webp",
      "kind": "Οθόνη Hub 5×5"
    },
    {
      "id": "matrix-on",
      "name": "Turn On 5x5 Light Matrix",
      "label": "Συνεχής εμφάνιση σχεδίου",
      "description": "Εμφανίζει ένα σχέδιο στην οθόνη 5×5 μέχρι να δοθεί άλλη εντολή για την οθόνη ή να σταματήσει το πρόγραμμα.",
      "params": "Σχέδιο",
      "example": "Στην εικόνα: εμφάνιση χαμόγελου χωρίς διάρκεια.",
      "source": 4,
      "image": "images/matrix-on.webp",
      "kind": "Οθόνη Hub 5×5"
    },
    {
      "id": "write",
      "name": "Write on 5x5 Light Matrix",
      "label": "Εμφάνιση κειμένου",
      "description": "Εμφανίζει κείμενο στην οθόνη 5×5 με διαδοχική κύλιση των χαρακτήρων.",
      "params": "Κείμενο",
      "example": "Στην εικόνα: Hello.",
      "source": 5,
      "image": "images/write.webp",
      "kind": "Οθόνη Hub 5×5"
    },
    {
      "id": "matrix-off",
      "name": "Turn off 5x5 Light Matrix",
      "label": "Σβήσιμο οθόνης Hub",
      "description": "Σβήνει όλα τα φωτεινά pixels της οθόνης 5×5.",
      "params": "Χωρίς παράμετρο",
      "example": "Σβήσε την οθόνη μετά την ολοκλήρωση μιας ένδειξης.",
      "source": 5,
      "image": "images/matrix-off.webp",
      "kind": "Οθόνη Hub 5×5"
    },
    {
      "id": "brightness",
      "name": "Set 5x5 Light Matrix Brightness",
      "label": "Ρύθμιση φωτεινότητας οθόνης",
      "description": "Ορίζει τη φωτεινότητα για την επόμενη εντολή της ακολουθίας που χρησιμοποιεί την οθόνη 5×5. Η προεπιλεγμένη τιμή είναι 100%.",
      "params": "Φωτεινότητα (%)",
      "example": "Στην εικόνα: 75%.",
      "source": 5,
      "image": "images/brightness.webp",
      "kind": "Οθόνη Hub 5×5"
    },
    {
      "id": "pixel",
      "name": "Set Pixel Brightness on 5x5 Light Matrix",
      "label": "Φωτεινότητα ενός pixel",
      "description": "Ρυθμίζει τη φωτεινότητα ενός μόνο pixel. Τα υπόλοιπα pixels παραμένουν όπως ήταν.",
      "params": "Συντεταγμένες pixel · φωτεινότητα (%)",
      "example": "Στην εικόνα: pixel (1, 1) στο 100%.",
      "source": 5,
      "image": "images/pixel.webp",
      "kind": "Οθόνη Hub 5×5"
    },
    {
      "id": "rotate",
      "name": "Rotate Orientation of 5x5 Light Matrix",
      "label": "Περιστροφή της ένδειξης",
      "description": "Περιστρέφει το περιεχόμενο που εμφανίζεται στην οθόνη 5×5, δεξιόστροφα ή αριστερόστροφα.",
      "params": "Φορά περιστροφής",
      "example": "Άλλαξε τη φορά εμφάνισης του σχεδίου.",
      "source": 6,
      "image": "images/rotate.webp",
      "kind": "Οθόνη Hub 5×5"
    },
    {
      "id": "orientation",
      "name": "Set Orientation of 5x5 Light Matrix",
      "label": "Ορισμός προσανατολισμού",
      "description": "Ορίζει τον προσανατολισμό της ένδειξης: όρθια, ανάποδα, αριστερά ή δεξιά. Η προεπιλογή είναι όρθια.",
      "params": "Προσανατολισμός",
      "example": "Στην εικόνα: upright (όρθια).",
      "source": 6,
      "image": "images/orientation.webp",
      "kind": "Οθόνη Hub 5×5"
    },
    {
      "id": "color-time",
      "name": "Turn On 3x3 Color Matrix for Seconds",
      "label": "Έγχρωμο σχέδιο για ορισμένο χρόνο",
      "description": "Εμφανίζει σχέδιο στην έγχρωμη μήτρα 3×3 για συγκεκριμένη διάρκεια και σβήνει τα pixels όταν τελειώσει ο χρόνος. Αφορά την ξεχωριστή μήτρα 3×3, όχι την οθόνη του Hub.",
      "params": "Θύρα · σχέδιο · δευτερόλεπτα",
      "example": "Στην εικόνα: θύρα A, κίτρινο σχέδιο για 2 δευτερόλεπτα.",
      "source": 6,
      "image": "images/color-time.webp",
      "kind": "Έγχρωμη μήτρα 3×3"
    },
    {
      "id": "color-on",
      "name": "Turn On 3x3 Color Matrix",
      "label": "Συνεχής εμφάνιση έγχρωμου σχεδίου",
      "description": "Εμφανίζει σχέδιο στη μήτρα 3×3 μέχρι να δοθεί άλλη εντολή για τη μήτρα ή να σταματήσει το πρόγραμμα.",
      "params": "Θύρα · σχέδιο",
      "example": "Στην εικόνα: θύρα A, κίτρινο σχέδιο.",
      "source": 6,
      "image": "images/color-on.webp",
      "kind": "Έγχρωμη μήτρα 3×3"
    },
    {
      "id": "color-off",
      "name": "Turn off 3x3 Color Matrix",
      "label": "Σβήσιμο έγχρωμης μήτρας",
      "description": "Σβήνει όλα τα φωτεινά pixels της έγχρωμης μήτρας 3×3.",
      "params": "Θύρα",
      "example": "Στην εικόνα: σβήσιμο στη θύρα A.",
      "source": 7,
      "image": "images/color-off.webp",
      "kind": "Έγχρωμη μήτρα 3×3"
    },
    {
      "id": "color-brightness",
      "name": "Set 3x3 Color Matrix Brightness",
      "label": "Φωτεινότητα έγχρωμης μήτρας",
      "description": "Ορίζει τη φωτεινότητα για την επόμενη εντολή της ακολουθίας που χρησιμοποιεί τη μήτρα 3×3. Η προεπιλογή είναι 100%.",
      "params": "Θύρα · φωτεινότητα (%)",
      "example": "Στην εικόνα: θύρα A, 75%.",
      "source": 7,
      "image": "images/color-brightness.webp",
      "kind": "Έγχρωμη μήτρα 3×3"
    },
    {
      "id": "color-pixel",
      "name": "Set Pixel Brightness on 3x3 Color Matrix",
      "label": "Χρώμα και φωτεινότητα ενός pixel",
      "description": "Ρυθμίζει το χρώμα και τη φωτεινότητα ενός pixel της μήτρας 3×3, χωρίς να αλλάζει τα υπόλοιπα.",
      "params": "Θύρα · συντεταγμένες · χρώμα · φωτεινότητα (%)",
      "example": "Στην εικόνα: θύρα A, pixel (1, 1), κόκκινο στο 100%.",
      "source": 7,
      "image": "images/color-pixel.webp",
      "kind": "Έγχρωμη μήτρα 3×3"
    },
    {
      "id": "color-rotate",
      "name": "Rotate Orientation of 3x3 Color Matrix",
      "label": "Περιστροφή έγχρωμης ένδειξης",
      "description": "Περιστρέφει το περιεχόμενο που εμφανίζεται στη μήτρα 3×3, δεξιόστροφα ή αριστερόστροφα.",
      "params": "Θύρα · φορά περιστροφής",
      "example": "Στην εικόνα: θύρα A.",
      "source": 7,
      "image": "images/color-rotate.webp",
      "kind": "Έγχρωμη μήτρα 3×3"
    },
    {
      "id": "color-orientation",
      "name": "Set Orientation of 3x3 Color Matrix",
      "label": "Ορισμός προσανατολισμού έγχρωμης μήτρας",
      "description": "Ορίζει τον προσανατολισμό της έγχρωμης μήτρας 3×3, όπως δείχνει η επιλογή upright στο πρωτότυπο block.",
      "params": "Θύρα · προσανατολισμός",
      "example": "Στην εικόνα: θύρα A, upright (όρθια).",
      "source": 7,
      "image": "images/color-orientation.webp",
      "kind": "Έγχρωμη μήτρα 3×3"
    },
    {
      "id": "button-light",
      "name": "Set Center Button Light",
      "label": "Χρώμα κεντρικού κουμπιού Hub",
      "description": "Ορίζει το χρώμα του φωτισμού του κεντρικού κουμπιού του Hub.",
      "params": "Χρώμα",
      "example": "Στην εικόνα: κόκκινο.",
      "source": 8,
      "image": "images/button-light.webp",
      "kind": "Φωτισμός συσκευών"
    },
    {
      "id": "distance-light",
      "name": "Light up Distance Sensor",
      "label": "Φώτα αισθητήρα απόστασης",
      "description": "Ενεργοποιεί ή απενεργοποιεί τα φώτα του αισθητήρα απόστασης.",
      "params": "Θύρα · επιλογή φώτων",
      "example": "Στην εικόνα: αισθητήρας στη θύρα A.",
      "source": 8,
      "image": "images/distance-light.webp",
      "kind": "Φωτισμός συσκευών"
    }
  ],
  "questions": [
    {
      "type": "block",
      "q": "Ποια εντολή εμφανίζει ένα σχέδιο στο Hub για 2 δευτερόλεπτα και μετά το σβήνει;",
      "options": [
        "matrix-on",
        "matrix-time",
        "matrix-off",
        "write"
      ],
      "answer": 1,
      "why": "Το Turn On 5x5 Light Matrix for Seconds σβήνει τα pixels όταν λήξει ο χρόνος."
    },
    {
      "type": "block",
      "q": "Ποια εντολή εμφανίζει τη λέξη Hello στην οθόνη 5×5;",
      "options": [
        "button-light",
        "matrix-on",
        "write",
        "pixel"
      ],
      "answer": 2,
      "why": "Το Write εμφανίζει κείμενο με κύλιση χαρακτήρων."
    },
    {
      "type": "block",
      "q": "Ποια εντολή σβήνει όλα τα pixels της οθόνης του Hub;",
      "options": [
        "matrix-off",
        "color-off",
        "brightness",
        "rotate"
      ],
      "answer": 0,
      "why": "Το Turn off 5x5 Light Matrix αφορά την οθόνη του Hub."
    },
    {
      "type": "text",
      "q": "Τι συμβαίνει όταν χρησιμοποιήσεις αυτή την εντολή χωρίς διάρκεια;",
      "options": [
        "Το σχέδιο σβήνει μετά από 2 δευτερόλεπτα",
        "Ανάβει μόνο το κεντρικό κουμπί",
        "Σβήνουν όλα τα pixels",
        "Το σχέδιο παραμένει μέχρι άλλη εντολή οθόνης ή τερματισμό"
      ],
      "answer": 3,
      "why": "Το Turn On 5x5 Light Matrix δεν έχει παράμετρο διάρκειας.",
      "context": [
        "matrix-on"
      ]
    },
    {
      "type": "text",
      "q": "Ποια είναι η προεπιλεγμένη φωτεινότητα της οθόνης 5×5 αν δεν την ορίσουμε;",
      "options": [
        "100%",
        "75%",
        "50%",
        "0%"
      ],
      "answer": 0,
      "why": "Στην πηγή αναφέρεται προεπιλεγμένη φωτεινότητα 100%.",
      "context": [
        "brightness"
      ]
    },
    {
      "type": "text",
      "q": "Τι αλλάζει το συγκεκριμένο block;",
      "options": [
        "Όλα τα pixels",
        "Μόνο το pixel (1, 1) στο 100%",
        "Το χρώμα του κεντρικού κουμπιού",
        "Τη φορά περιστροφής"
      ],
      "answer": 1,
      "why": "Η εντολή ενημερώνει μόνο το συγκεκριμένο pixel.",
      "context": [
        "pixel"
      ]
    },
    {
      "type": "block",
      "q": "Ποια εντολή ορίζει την ένδειξη της οθόνης 5×5 σε όρθιο προσανατολισμό;",
      "options": [
        "color-orientation",
        "rotate",
        "orientation",
        "matrix-off"
      ],
      "answer": 2,
      "why": "Το Set Orientation ορίζει προσανατολισμό, εδώ upright. Δεν αφορά την πρόσθετη μήτρα 3×3."
    },
    {
      "type": "text",
      "q": "Τι ρυθμίζει η συγκεκριμένη εντολή της έγχρωμης μήτρας 3×3;",
      "options": [
        "Όλο το Hub σε κόκκινο",
        "Μόνο τον χρόνο εμφάνισης",
        "Όλα τα pixels στο 75%",
        "Το pixel (1, 1) της μήτρας στη θύρα A σε κόκκινο με φωτεινότητα 100%"
      ],
      "answer": 3,
      "why": "Το Set Pixel Brightness on 3x3 Color Matrix ενημερώνει μόνο το επιλεγμένο pixel και το χρώμα του.",
      "context": [
        "color-pixel"
      ]
    },
    {
      "type": "block",
      "q": "Ποια εντολή αλλάζει το χρώμα του κεντρικού κουμπιού του Hub σε κόκκινο;",
      "options": [
        "button-light",
        "color-pixel",
        "distance-light",
        "write"
      ],
      "answer": 0,
      "why": "Το Set Center Button Light αλλάζει τον φωτισμό του κεντρικού κουμπιού."
    },
    {
      "type": "block",
      "q": "Ποια εντολή ελέγχει τα φώτα του αισθητήρα απόστασης στη θύρα A;",
      "options": [
        "color-on",
        "distance-light",
        "button-light",
        "matrix-time"
      ],
      "answer": 1,
      "why": "Το Light up Distance Sensor ενεργοποιεί ή απενεργοποιεί τα φώτα του αισθητήρα απόστασης."
    }
  ]
};
