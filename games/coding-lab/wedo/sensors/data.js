window.CODING_LESSON = {
  "title": "Αισθητήρες",
  "category": "Sensors",
  "blocks": [
    {
      "id": "any-change",
      "name": "Any Distance Change",
      "label": "Οποιαδήποτε μεταβολή απόστασης",
      "description": "Εισάγει σε ένα block τη λειτουργία ανίχνευσης οποιασδήποτε μεταβολής της απόστασης.",
      "params": "Είσοδος του αισθητήρα κίνησης: οποιαδήποτε μεταβολή απόστασης.",
      "example": "Σύνδεσέ την σε Wait For, ώστε το πρόγραμμα να περιμένει μια μεταβολή απόστασης.",
      "source": 6,
      "image": "images/any-change.webp",
      "kind": "Motion Sensor · Κίνηση"
    },
    {
      "id": "closer",
      "name": "Distance Change Closer",
      "label": "Μείωση απόστασης",
      "description": "Εισάγει σε ένα block τη λειτουργία ανίχνευσης μείωσης της απόστασης ανάμεσα στον αισθητήρα και ένα αντικείμενο.",
      "params": "Είσοδος του αισθητήρα κίνησης: προσέγγιση αντικειμένου.",
      "example": "Περίμενε μέχρι ένα αντικείμενο να πλησιάσει τον αισθητήρα.",
      "source": 6,
      "image": "images/closer.webp",
      "kind": "Motion Sensor · Κίνηση"
    },
    {
      "id": "further",
      "name": "Distance Change Further",
      "label": "Αύξηση απόστασης",
      "description": "Εισάγει σε ένα block τη λειτουργία ανίχνευσης αύξησης της απόστασης ανάμεσα στον αισθητήρα και ένα αντικείμενο.",
      "params": "Είσοδος του αισθητήρα κίνησης: απομάκρυνση αντικειμένου.",
      "example": "Περίμενε μέχρι ένα αντικείμενο να απομακρυνθεί από τον αισθητήρα.",
      "source": 6,
      "image": "images/further.webp",
      "kind": "Motion Sensor · Κίνηση"
    },
    {
      "id": "shake",
      "name": "Shake",
      "label": "Ανακίνηση",
      "description": "Εισάγει σε ένα block τη λειτουργία ανακίνησης του αισθητήρα κλίσης.",
      "params": "Είσοδος του αισθητήρα κλίσης: ανακίνηση.",
      "example": "Περίμενε μέχρι να ανακινηθεί η κατασκευή.",
      "source": 7,
      "image": "images/shake.webp",
      "kind": "Tilt Sensor · Κλίση"
    },
    {
      "id": "down",
      "name": "Tilt Down",
      "label": "Κλίση προς τα κάτω",
      "description": "Εισάγει σε ένα block τη λειτουργία κλίσης προς τα κάτω.",
      "params": "Είσοδος του αισθητήρα κλίσης: Tilt Down.",
      "example": "Περίμενε μέχρι να ανιχνευθεί κλίση προς τα κάτω.",
      "source": 7,
      "image": "images/down.webp",
      "kind": "Tilt Sensor · Κλίση"
    },
    {
      "id": "up",
      "name": "Tilt Up",
      "label": "Κλίση προς τα πάνω",
      "description": "Εισάγει σε ένα block τη λειτουργία κλίσης προς τα πάνω.",
      "params": "Είσοδος του αισθητήρα κλίσης: Tilt Up.",
      "example": "Περίμενε μέχρι να ανιχνευθεί κλίση προς τα πάνω.",
      "source": 7,
      "image": "images/up.webp",
      "kind": "Tilt Sensor · Κλίση"
    },
    {
      "id": "that-way",
      "name": "Tilt That Way",
      "label": "Κλίση προς τη μία πλευρά",
      "description": "Εισάγει σε ένα block τη λειτουργία Tilt That Way του αισθητήρα κλίσης.",
      "params": "Είσοδος του αισθητήρα κλίσης: η μία πλευρική φορά που δείχνει το εικονίδιο.",
      "example": "Χρησιμοποίησε το εικονίδιο για να επιλέξεις τη συγκεκριμένη πλευρική κλίση.",
      "source": 7,
      "image": "images/that-way.webp",
      "kind": "Tilt Sensor · Κλίση"
    },
    {
      "id": "this-way",
      "name": "Tilt This Way",
      "label": "Κλίση προς την άλλη πλευρά",
      "description": "Εισάγει σε ένα block τη λειτουργία Tilt This Way του αισθητήρα κλίσης.",
      "params": "Είσοδος του αισθητήρα κλίσης: η άλλη πλευρική φορά που δείχνει το εικονίδιο.",
      "example": "Δοκίμασε την αντίθετη πλευρική κλίση από το Tilt That Way.",
      "source": 7,
      "image": "images/this-way.webp",
      "kind": "Tilt Sensor · Κλίση"
    },
    {
      "id": "no-tilt",
      "name": "Tilt Sensor No Tilt",
      "label": "Χωρίς κλίση — οριζόντια θέση",
      "description": "Εισάγει σε ένα block τη λειτουργία χωρίς κλίση, δηλαδή την οριζόντια θέση του αισθητήρα.",
      "params": "Είσοδος του αισθητήρα κλίσης: No Tilt.",
      "example": "Περίμενε μέχρι ο αισθητήρας να επιστρέψει στην οριζόντια θέση.",
      "source": 7,
      "image": "images/no-tilt.webp",
      "kind": "Tilt Sensor · Κλίση"
    },
    {
      "id": "distance",
      "name": "Distance Sensor Input",
      "label": "Αριθμητική τιμή απόστασης",
      "description": "Εισάγει σε ένα block την τιμή που ανιχνεύει ο αισθητήρας κίνησης, από 0 έως 10.",
      "params": "Αριθμητική τιμή από 0 έως 10. Η πηγή δεν αναφέρει μονάδα μέτρησης.",
      "example": "Σύνδεσέ την στο Display Block για να εμφανίσεις την τιμή που ανιχνεύει ο αισθητήρας.",
      "source": 7,
      "image": "images/distance.webp",
      "kind": "Motion Sensor · Κίνηση"
    }
  ],
  "questions": [
    {
      "type": "block",
      "q": "Ποια είσοδος ανιχνεύει οποιαδήποτε μεταβολή της απόστασης;",
      "options": [
        "any-change",
        "no-tilt",
        "distance"
      ],
      "answer": 0,
      "why": "Το Any Distance Change ανιχνεύει μεταβολή της απόστασης ανεξάρτητα από τη φορά της."
    },
    {
      "type": "block",
      "q": "Ένα αντικείμενο πλησιάζει τον αισθητήρα. Ποια είσοδος ανιχνεύει τη συγκεκριμένη μεταβολή;",
      "options": [
        "further",
        "closer",
        "no-tilt"
      ],
      "answer": 1,
      "why": "Το Distance Change Closer ανιχνεύει μείωση απόστασης."
    },
    {
      "type": "block",
      "q": "Ένα αντικείμενο απομακρύνεται από τον αισθητήρα. Ποια είσοδος ανιχνεύει αύξηση απόστασης;",
      "options": [
        "closer",
        "shake",
        "further"
      ],
      "answer": 2,
      "why": "Το Distance Change Further ανιχνεύει αύξηση απόστασης."
    },
    {
      "type": "text",
      "q": "Ποιον αισθητήρα χρησιμοποιεί η είσοδος Shake;",
      "options": [
        "Αισθητήρα κλίσης",
        "Αισθητήρα κίνησης",
        "Μικρόφωνο"
      ],
      "answer": 0,
      "why": "Το Shake είναι λειτουργία του αισθητήρα κλίσης.",
      "context": [
        "shake"
      ]
    },
    {
      "type": "block",
      "q": "Ποια είσοδος αντιστοιχεί στην κλίση προς τα κάτω;",
      "options": [
        "up",
        "down",
        "no-tilt"
      ],
      "answer": 1,
      "why": "Το Tilt Down αντιστοιχεί στην κλίση προς τα κάτω."
    },
    {
      "type": "block",
      "q": "Ποια είσοδος αντιστοιχεί στην κλίση προς τα πάνω;",
      "options": [
        "down",
        "shake",
        "up"
      ],
      "answer": 2,
      "why": "Το Tilt Up αντιστοιχεί στην κλίση προς τα πάνω."
    },
    {
      "type": "text",
      "q": "Τι εκφράζει η είσοδος Tilt That Way;",
      "options": [
        "Μία από τις δύο πλευρικές φορές κλίσης",
        "Αριθμητική απόσταση",
        "Οριζόντια θέση"
      ],
      "answer": 0,
      "why": "Το Tilt That Way αφορά τη συγκεκριμένη πλευρική φορά που δείχνει το εικονίδιο.",
      "context": [
        "that-way"
      ]
    },
    {
      "type": "text",
      "q": "Ποια είσοδος είναι η αντίθετη πλευρική κλίση από το Tilt That Way;",
      "options": [
        "Tilt Down",
        "Tilt This Way",
        "Shake"
      ],
      "answer": 1,
      "why": "Τα Tilt That Way και Tilt This Way αντιστοιχούν σε αντίθετες πλευρικές κλίσεις.",
      "context": [
        "that-way",
        "this-way"
      ]
    },
    {
      "type": "block",
      "q": "Ο αισθητήρας κλίσης βρίσκεται σε οριζόντια θέση. Ποια είσοδος αντιστοιχεί σε αυτή την κατάσταση;",
      "options": [
        "shake",
        "down",
        "no-tilt"
      ],
      "answer": 2,
      "why": "Το Tilt Sensor No Tilt αντιστοιχεί στην οριζόντια θέση."
    },
    {
      "type": "text",
      "q": "Ποιο είναι το εύρος αριθμητικών τιμών της εισόδου Distance Sensor Input;",
      "options": [
        "0 έως 10",
        "0 έως 100",
        "1 έως 360"
      ],
      "answer": 0,
      "why": "Η πηγή αναφέρει τιμή από 0 έως 10, χωρίς μονάδα μέτρησης.",
      "context": [
        "distance"
      ]
    }
  ]
};
