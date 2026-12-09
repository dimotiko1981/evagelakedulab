window.CODING_LESSON = {
  "title": "Ήχος",
  "category": "Sound",
  "blocks": [
    {
      "id": "play-sound",
      "name": "Play Sound until Done",
      "label": "Αναπαραγωγή ήχου με αναμονή",
      "description": "Αναπαράγει τον επιλεγμένο ήχο στη συσκευή και περιμένει να ολοκληρωθεί πριν συνεχίσει την ακολουθία. Μπορείς να προσθέσεις ήχους στο έργο με το Add Sound.",
      "params": "Επιλεγμένος ήχος",
      "example": "Στην εικόνα: Cat Meow 1, μέχρι να ολοκληρωθεί.",
      "source": 8,
      "image": "images/play-sound.webp",
      "kind": "Αναπαραγωγή ήχου"
    },
    {
      "id": "start-sound",
      "name": "Start Sound",
      "label": "Έναρξη ήχου χωρίς αναμονή",
      "description": "Ξεκινά τον επιλεγμένο ήχο στη συσκευή και συνεχίζει αμέσως στην επόμενη εντολή, χωρίς να περιμένει το τέλος του ήχου.",
      "params": "Επιλεγμένος ήχος",
      "example": "Στην εικόνα: Cat Meow 1.",
      "source": 8,
      "image": "images/start-sound.webp",
      "kind": "Αναπαραγωγή ήχου"
    },
    {
      "id": "beep-time",
      "name": "Play Beep for Seconds",
      "label": "Beep για συγκεκριμένη διάρκεια",
      "description": "Αναπαράγει έναν τόνο για τη διάρκεια που ορίζεται στο block.",
      "params": "Τιμή τόνου · δευτερόλεπτα",
      "example": "Στην εικόνα: τόνος 60 για 0,2 δευτερόλεπτα.",
      "source": 8,
      "image": "images/beep-time.webp",
      "kind": "Αναπαραγωγή ήχου"
    },
    {
      "id": "start-beep",
      "name": "Start Playing Beep",
      "label": "Συνεχής αναπαραγωγή beep",
      "description": "Αρχίζει την αναπαραγωγή τόνου στο Hub. Ο τόνος συνεχίζεται μέχρι κάποια εντολή του προγράμματος να τον σταματήσει.",
      "params": "Τιμή τόνου",
      "example": "Στην εικόνα: τόνος 60 χωρίς καθορισμένη διάρκεια.",
      "source": 9,
      "image": "images/start-beep.webp",
      "kind": "Αναπαραγωγή ήχου"
    },
    {
      "id": "stop",
      "name": "Stop All Sounds",
      "label": "Διακοπή όλων των ήχων",
      "description": "Σταματά όλους τους ήχους που αναπαράγονται εκείνη τη στιγμή, τόσο τους τόνους beep όσο και τα αρχεία ήχου.",
      "params": "Χωρίς παράμετρο",
      "example": "Σταμάτησε τους ήχους όταν ολοκληρωθεί η αποστολή.",
      "source": 9,
      "image": "images/stop.webp",
      "kind": "Αναπαραγωγή ήχου"
    },
    {
      "id": "change-effect",
      "name": "Change Pitch Effect By",
      "label": "Μεταβολή ηχητικού εφέ",
      "description": "Μεταβάλλει κατά μια τιμή το εφέ pitch (ύψος τόνου) ή pan (κατανομή αριστερά/δεξιά) των ήχων που αναπαράγονται στη συσκευή. Για το pan: −100 μόνο αριστερά, 0 κανονικά, 100 μόνο δεξιά.",
      "params": "Είδος εφέ · μεταβολή",
      "example": "Στην εικόνα: αύξηση του pitch κατά 10.",
      "source": 9,
      "image": "images/change-effect.webp",
      "kind": "Ηχητικά εφέ"
    },
    {
      "id": "set-effect",
      "name": "Set Pitch Effect By",
      "label": "Ορισμός ηχητικού εφέ",
      "description": "Ορίζει το επιλεγμένο εφέ pitch ή pan σε συγκεκριμένη τιμή, αντί να το αυξάνει ή να το μειώνει σχετικά με την τρέχουσα τιμή.",
      "params": "Είδος εφέ · τιμή",
      "example": "Στην εικόνα: pitch στο 100.",
      "source": 9,
      "image": "images/set-effect.webp",
      "kind": "Ηχητικά εφέ"
    },
    {
      "id": "clear-effects",
      "name": "Clear Sound Effects",
      "label": "Επαναφορά ηχητικών εφέ",
      "description": "Επαναφέρει και τα δύο εφέ, pitch και pan, στην κανονική τους κατάσταση.",
      "params": "Χωρίς παράμετρο",
      "example": "Επανέφερε τον αρχικό ήχο μετά τη χρήση εφέ.",
      "source": 10,
      "image": "images/clear-effects.webp",
      "kind": "Ηχητικά εφέ"
    },
    {
      "id": "change-volume",
      "name": "Change Volume",
      "label": "Μεταβολή έντασης",
      "description": "Μεταβάλλει την τρέχουσα ένταση κατά την τιμή που δίνεται. Η προεπιλεγμένη ένταση είναι 100%.",
      "params": "Μεταβολή έντασης",
      "example": "Στην εικόνα: μείωση κατά 10. Από 100% γίνεται 90%.",
      "source": 10,
      "image": "images/change-volume.webp",
      "kind": "Ένταση ήχου"
    },
    {
      "id": "set-volume",
      "name": "Set Volume",
      "label": "Ορισμός έντασης",
      "description": "Ορίζει την ένταση σε συγκεκριμένο ποσοστό. Η προεπιλεγμένη τιμή είναι 100%.",
      "params": "Ένταση (%)",
      "example": "Στην εικόνα: ένταση 100%.",
      "source": 10,
      "image": "images/set-volume.webp",
      "kind": "Ένταση ήχου"
    },
    {
      "id": "volume",
      "name": "Volume",
      "label": "Ανάγνωση τρέχουσας έντασης",
      "description": "Επιστρέφει την τρέχουσα ένταση του ήχου. Είναι block τιμής, όχι εντολή που αλλάζει την ένταση.",
      "params": "Χωρίς παράμετρο · επιστρέφει τιμή",
      "example": "Χρησιμοποίησε την τιμή volume σε μια συνθήκη ή έναν υπολογισμό.",
      "source": 10,
      "image": "images/volume.webp",
      "kind": "Ένταση ήχου"
    }
  ],
  "questions": [
    {
      "type": "block",
      "q": "Ποιο block αναπαράγει έναν ήχο και περιμένει να ολοκληρωθεί πριν συνεχίσει το πρόγραμμα;",
      "options": [
        "start-sound",
        "play-sound",
        "start-beep",
        "stop"
      ],
      "answer": 1,
      "why": "Το Play Sound until Done περιμένει να ολοκληρωθεί ο ήχος."
    },
    {
      "type": "text",
      "q": "Τι συμβαίνει μετά την εκτέλεση αυτής της εντολής;",
      "options": [
        "Το πρόγραμμα σταματά οριστικά",
        "Ο ήχος δεν ακούγεται",
        "Ξεκινά ο ήχος και εκτελείται αμέσως η επόμενη εντολή",
        "Το πρόγραμμα περιμένει να τελειώσει ο ήχος"
      ],
      "answer": 2,
      "why": "Το Start Sound δεν περιμένει να ολοκληρωθεί η αναπαραγωγή.",
      "context": [
        "start-sound"
      ]
    },
    {
      "type": "text",
      "q": "Ποια διάρκεια έχει ο τόνος που εμφανίζεται στο block;",
      "options": [
        "0,2 δευτερόλεπτα",
        "2 δευτερόλεπτα",
        "60 δευτερόλεπτα",
        "Δεν έχει καθορισμένη διάρκεια"
      ],
      "answer": 0,
      "why": "Το δεύτερο αριθμητικό πεδίο δείχνει τη διάρκεια του beep σε δευτερόλεπτα.",
      "context": [
        "beep-time"
      ]
    },
    {
      "type": "block",
      "q": "Ποια εντολή ξεκινά έναν τόνο στο Hub που συνεχίζεται μέχρι να σταματήσει από το πρόγραμμα;",
      "options": [
        "play-sound",
        "beep-time",
        "stop",
        "start-beep"
      ],
      "answer": 3,
      "why": "Το Start Playing Beep δεν έχει πεδίο διάρκειας."
    },
    {
      "type": "block",
      "q": "Ποιο block σταματά όλους τους ήχους που παίζουν εκείνη τη στιγμή;",
      "options": [
        "stop",
        "clear-effects",
        "set-volume",
        "start-sound"
      ],
      "answer": 0,
      "why": "Το Stop All Sounds σταματά τα beeps και τα αρχεία ήχου."
    },
    {
      "type": "text",
      "q": "Τι κάνει η εντολή αυτή στο εφέ pitch;",
      "options": [
        "Το ορίζει στο 100",
        "Το αυξάνει κατά 10",
        "Το επαναφέρει στο κανονικό",
        "Σταματά όλους τους ήχους"
      ],
      "answer": 1,
      "why": "Το Change Pitch Effect By μεταβάλλει το εφέ κατά την καθορισμένη τιμή.",
      "context": [
        "change-effect"
      ]
    },
    {
      "type": "block",
      "q": "Ποια εντολή ορίζει το pitch σε συγκεκριμένη τιμή, αντί να το μεταβάλλει σχετικά;",
      "options": [
        "change-effect",
        "clear-effects",
        "set-effect",
        "set-volume"
      ],
      "answer": 2,
      "why": "Το block set pitch effect to ορίζει την τιμή του εφέ."
    },
    {
      "type": "block",
      "q": "Ποια εντολή επαναφέρει τα εφέ pitch και pan στο κανονικό;",
      "options": [
        "stop",
        "volume",
        "change-effect",
        "clear-effects"
      ],
      "answer": 3,
      "why": "Το Clear Sound Effects επαναφέρει και τα δύο εφέ."
    },
    {
      "type": "text",
      "q": "Αν η ένταση είναι 100%, τι θα γίνει μετά από αυτό το block;",
      "options": [
        "90%",
        "10%",
        "100%",
        "0%"
      ],
      "answer": 0,
      "why": "Το Change Volume με τιμή −10 μειώνει την ένταση κατά 10 μονάδες.",
      "context": [
        "change-volume"
      ]
    },
    {
      "type": "block",
      "q": "Ποιο block επιστρέφει την τρέχουσα ένταση χωρίς να την αλλάζει;",
      "options": [
        "set-volume",
        "volume",
        "change-volume",
        "set-effect"
      ],
      "answer": 1,
      "why": "Το Volume είναι block ανάγνωσης τιμής. Το Set Volume αντίθετα αλλάζει την ένταση."
    }
  ]
};
