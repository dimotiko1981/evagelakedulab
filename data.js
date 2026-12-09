window.CODING_LESSON = {
  "title": "Επεκτάσεις",
  "category": "Extensions",
  "blocks": [
    {
      "id": "b01",
      "name": "Set Forecast Location",
      "label": "Ορισμός τοποθεσίας",
      "description": "Ορίζει την τοποθεσία για την οποία ζητούνται προβλέψεις.",
      "params": "Όνομα τοποθεσίας.",
      "example": "Επίλεξε Billund για την πρόγνωση της περιοχής.",
      "source": 27,
      "kind": "Weather",
      "image": "images/b01.webp"
    },
    {
      "id": "b02",
      "name": "Forecast Location",
      "label": "Τοποθεσία πρόγνωσης",
      "description": "Επιστρέφει την τοποθεσία που έχει οριστεί.",
      "params": "Χωρίς παράμετρο.",
      "example": "Διάβασε την επιλεγμένη τοποθεσία.",
      "source": 28,
      "kind": "Weather",
      "image": "images/b02.webp"
    },
    {
      "id": "b03",
      "name": "Forecast Temperature",
      "label": "Θερμοκρασία πρόγνωσης",
      "description": "Επιστρέφει την προβλεπόμενη θερμοκρασία.",
      "params": "°C ή °F.",
      "example": "Εμφάνισε τη θερμοκρασία σε °C.",
      "source": 28,
      "kind": "Weather",
      "image": "images/b03.webp"
    },
    {
      "id": "b04",
      "name": "Forecast Wind Speed",
      "label": "Ταχύτητα ανέμου",
      "description": "Επιστρέφει την προβλεπόμενη ταχύτητα ανέμου.",
      "params": "m/s ή mph.",
      "example": "Διάβασε την ταχύτητα σε m/s.",
      "source": 28,
      "kind": "Weather",
      "image": "images/b04.webp"
    },
    {
      "id": "b05",
      "name": "Is forecast?",
      "label": "Έλεγχος καιρικής συνθήκης",
      "description": "Επιστρέφει αληθές αν η πρόγνωση ταιριάζει στην επιλεγμένη συνθήκη.",
      "params": "Καιρική συνθήκη.",
      "example": "Έλεγξε αν προβλέπεται συννεφιά.",
      "source": 28,
      "kind": "Weather",
      "image": "images/b05.webp"
    },
    {
      "id": "b06",
      "name": "Forecast Precipitation",
      "label": "Προβλεπόμενος υετός",
      "description": "Επιστρέφει την ποσότητα αναμενόμενου υετού.",
      "params": "mm ή ίντσες.",
      "example": "Διάβασε την ποσότητα σε mm.",
      "source": 28,
      "kind": "Weather",
      "image": "images/b06.webp"
    },
    {
      "id": "b07",
      "name": "Forecast Air Pressure",
      "label": "Ατμοσφαιρική πίεση",
      "description": "Επιστρέφει την προβλεπόμενη ατμοσφαιρική πίεση στην τοποθεσία.",
      "params": "Μονάδα hPa.",
      "example": "Χρησιμοποίησε την τιμή σε καταγραφή. Η πηγή δεν δείχνει το γραφικό block.",
      "source": 29,
      "kind": "Weather",
      "image": null
    },
    {
      "id": "b08",
      "name": "Forecast Wind Direction",
      "label": "Διεύθυνση ανέμου",
      "description": "Επιστρέφει τη διεύθυνση ως κείμενο N, NE, E, SE, S, SW, W ή NW.",
      "params": "Χωρίς παράμετρο.",
      "example": "Η τιμή N σημαίνει βορράς.",
      "source": 29,
      "kind": "Weather",
      "image": "images/b08.webp"
    },
    {
      "id": "b09",
      "name": "Set Forecast to Now",
      "label": "Πρόγνωση για τώρα",
      "description": "Ορίζει τον χρόνο της πρόγνωσης στο τώρα, όχι ζωντανή μέτρηση.",
      "params": "Χωρίς παράμετρο.",
      "example": "Επανέφερε τον χρόνο πρόγνωσης στο τώρα.",
      "source": 29,
      "kind": "Weather",
      "image": "images/b09.webp"
    },
    {
      "id": "b10",
      "name": "Change Forecast Time By",
      "label": "Μεταβολή χρόνου πρόγνωσης",
      "description": "Μετακινεί τον ήδη ορισμένο χρόνο κατά αριθμό ωρών.",
      "params": "Ώρες.",
      "example": "Μετέφερε την πρόγνωση κατά 1 ώρα.",
      "source": 29,
      "kind": "Weather",
      "image": "images/b10.webp"
    },
    {
      "id": "b11",
      "name": "Set Forecast to Future Time",
      "label": "Πρόγνωση μελλοντικού χρόνου",
      "description": "Ορίζει την πρόγνωση 1 έως 9 ημέρες μπροστά σε συγκεκριμένη ώρα.",
      "params": "Ημέρα και ώρα 24ώρου.",
      "example": "Επίλεξε αύριο στις 12.",
      "source": 30,
      "kind": "Weather",
      "image": "images/b11.webp"
    },
    {
      "id": "b12",
      "name": "Forecast Time Difference",
      "label": "Χρονική διαφορά πρόγνωσης",
      "description": "Επιστρέφει πόσες ώρες απέχει η πρόγνωση από τον τρέχοντα χρόνο.",
      "params": "Χωρίς παράμετρο.",
      "example": "Από 10:00 έως 16:00 η διαφορά είναι 6 ώρες.",
      "source": 30,
      "kind": "Weather",
      "image": "images/b12.webp"
    },
    {
      "id": "b13",
      "name": "Go to Relative Motor Position at Speed",
      "label": "Κίνηση σε σχετική θέση",
      "description": "Οδηγεί τον κινητήρα σε σχετική θέση με καθορισμένη ταχύτητα. Η σχετική θέση δεν περιορίζεται στο εύρος της απόλυτης.",
      "params": "Θύρα, θέση σε μοίρες, ταχύτητα %.",
      "example": "Οδήγησε τον A στη σχετική θέση 0 με ταχύτητα 100%.",
      "source": 30,
      "kind": "More Motors",
      "image": "images/b13.webp"
    },
    {
      "id": "b14",
      "name": "Set Relative Motor Position to 0",
      "label": "Ορισμός σχετικής θέσης",
      "description": "Ορίζει την τιμή αναφοράς της σχετικής θέσης, χωρίς να απαιτείται περιστροφή.",
      "params": "Θύρα, τιμή.",
      "example": "Όρισε τη σχετική θέση του A στο 0.",
      "source": 30,
      "kind": "More Motors",
      "image": "images/b14.webp"
    },
    {
      "id": "b15",
      "name": "Relative Motor Position",
      "label": "Ανάγνωση σχετικής θέσης",
      "description": "Επιστρέφει τις μοίρες περιστροφής από την έναρξη ή τον τελευταίο ορισμό θέσης.",
      "params": "Θύρα κινητήρα.",
      "example": "Μέτρησε πόσο έχει περιστραφεί ο A.",
      "source": 31,
      "kind": "More Motors",
      "image": "images/b15.webp"
    },
    {
      "id": "b16",
      "name": "Start Motor with Power",
      "label": "Εκκίνηση με ισχύ",
      "description": "Λειτουργεί τον κινητήρα συνεχώς με καθορισμένο ποσοστό ισχύος, όχι με ρύθμιση σταθερής ταχύτητας.",
      "params": "Θύρα, ισχύς %.",
      "example": "Εκκίνησε τον A με ισχύ 100%.",
      "source": 31,
      "kind": "More Motors",
      "image": "images/b16.webp"
    },
    {
      "id": "b17",
      "name": "Motor Power",
      "label": "Ανάγνωση ισχύος",
      "description": "Επιστρέφει το ποσοστό ισχύος που χρησιμοποιεί ο κινητήρας.",
      "params": "Θύρα.",
      "example": "Διάβασε την ισχύ του A.",
      "source": 31,
      "kind": "More Motors",
      "image": "images/b17.webp"
    },
    {
      "id": "b18",
      "name": "Stop and Coast Motors",
      "label": "Τρόπος σταματήματος κινητήρα",
      "description": "Ορίζει brake (πέδηση), hold position (διατήρηση θέσης) ή coast (διακοπή ισχύος).",
      "params": "Θύρα, τρόπος σταματήματος.",
      "example": "Επίλεξε brake για τον A.",
      "source": 31,
      "kind": "More Motors",
      "image": "images/b18.webp"
    },
    {
      "id": "b19",
      "name": "Set Motor Acceleration",
      "label": "Επιτάχυνση κινητήρα",
      "description": "Ορίζει επιτάχυνση και επιβράδυνση. Η πηγή αναφέρει fast, medium, slow και προσαρμοσμένες τιμές 1–10000.",
      "params": "Θύρα, ρύθμιση.",
      "example": "Επίλεξε medium.",
      "source": 32,
      "kind": "More Motors",
      "image": "images/b19.webp"
    },
    {
      "id": "b20",
      "name": "Start Moving at Speed",
      "label": "Κίνηση με δύο ταχύτητες",
      "description": "Ξεκινά συνεχή κίνηση με ξεχωριστή ταχύτητα για τον αριστερό και τον δεξιό κινητήρα.",
      "params": "Δύο ποσοστά ταχύτητας.",
      "example": "Όρισε 50% και 50%.",
      "source": 32,
      "kind": "More Movement",
      "image": "images/b20.webp"
    },
    {
      "id": "b21",
      "name": "Set Movement Motors to Brake at Stop",
      "label": "Τρόπος σταματήματος βάσης",
      "description": "Ορίζει τον τρόπο που σταματούν οι κινητήρες κίνησης μετά από εντολή διάρκειας ή Stop Moving.",
      "params": "Τρόπος σταματήματος.",
      "example": "Επίλεξε brake.",
      "source": 32,
      "kind": "More Movement",
      "image": "images/b21.webp"
    },
    {
      "id": "b22",
      "name": "Set Movement Acceleration",
      "label": "Επιτάχυνση βάσης",
      "description": "Ορίζει επιτάχυνση και επιβράδυνση της βάσης κίνησης. Επιτρέπει fast, medium, slow ή προσαρμοσμένες τιμές.",
      "params": "Ρύθμιση επιτάχυνσης.",
      "example": "Επίλεξε medium για τη βάση.",
      "source": 33,
      "kind": "More Movement",
      "image": "images/b22.webp"
    },
    {
      "id": "b23",
      "name": "Raw Color",
      "label": "Ακατέργαστη τιμή χρώματος",
      "description": "Επιστρέφει την τιμή του κόκκινου, πράσινου ή μπλε καναλιού του αισθητήρα από 0 έως 255.",
      "params": "Θύρα, κανάλι χρώματος.",
      "example": "Διάβασε το red από τη θύρα A.",
      "source": 33,
      "kind": "More Sensors",
      "image": "images/b23.webp"
    },
    {
      "id": "b24",
      "name": "Hub Acceleration",
      "label": "Επιτάχυνση Hub",
      "description": "Επιστρέφει την επιτάχυνση του Hub στον επιλεγμένο άξονα.",
      "params": "X, Y ή Z.",
      "example": "Παρατήρησε την τιμή στον άξονα X.",
      "source": 33,
      "kind": "More Sensors",
      "image": "images/b24.webp"
    },
    {
      "id": "b25",
      "name": "Hub Angular Velocity",
      "label": "Γωνιακή ταχύτητα Hub",
      "description": "Επιστρέφει τη γωνιακή ταχύτητα στον επιλεγμένο άξονα.",
      "params": "X, Y ή Z.",
      "example": "Διάβασε τη γωνιακή ταχύτητα στον X.",
      "source": 33,
      "kind": "More Sensors",
      "image": "images/b25.webp"
    },
    {
      "id": "b26",
      "name": "Hub Orientation",
      "label": "Προσανατολισμός Hub",
      "description": "Επιστρέφει κωδικό: 0 πάνω, 1 μπροστά, 2 δεξιά, 3 κάτω, 4 πίσω, 5 αριστερά.",
      "params": "Χωρίς παράμετρο.",
      "example": "Η τιμή 3 αντιστοιχεί στο κάτω μέρος.",
      "source": 34,
      "kind": "More Sensors",
      "image": "images/b26.webp"
    },
    {
      "id": "b27",
      "name": "Gesture",
      "label": "Χειρονομία Hub",
      "description": "Επιστρέφει τον κωδικό της χειρονομίας: 0 tapped, 2 shaking, 3 falling, όπως στην πηγή.",
      "params": "Χωρίς παράμετρο.",
      "example": "Η τιμή 2 δηλώνει κούνημα.",
      "source": 34,
      "kind": "More Sensors",
      "image": "images/b27.webp"
    },
    {
      "id": "b28",
      "name": "Set Hub Sensor Orientation",
      "label": "Ορισμός προσανατολισμού αισθητήρα",
      "description": "Ρυθμίζει τον προσανατολισμό του γυροσκοπικού αισθητήρα και μεταβάλλει τους άξονες των σχετικών blocks.",
      "params": "front, back, top, down, left side, right side.",
      "example": "Όρισε front.",
      "source": 34,
      "kind": "More Sensors",
      "image": "images/b28.webp"
    },
    {
      "id": "b29",
      "name": "Play Drum",
      "label": "Αναπαραγωγή κρουστού",
      "description": "Παίζει το επιλεγμένο κρουστό για καθορισμένη διάρκεια σε beats.",
      "params": "Κρουστό, beats.",
      "example": "Παίξε Snare Drum για 0,25 beats.",
      "source": 35,
      "kind": "Music",
      "image": "images/b29.webp"
    },
    {
      "id": "b30",
      "name": "Rest",
      "label": "Μουσική παύση",
      "description": "Εκτελεί παύση καθορισμένης διάρκειας σε beats.",
      "params": "Beats.",
      "example": "Περίμενε 0,25 beats.",
      "source": 35,
      "kind": "Music",
      "image": "images/b30.webp"
    },
    {
      "id": "b31",
      "name": "Play Note",
      "label": "Αναπαραγωγή νότας",
      "description": "Παίζει την επιλεγμένη νότα για καθορισμένο αριθμό beats.",
      "params": "Νότα, beats.",
      "example": "Παίξε νότα 60 για 0,25 beats.",
      "source": 35,
      "kind": "Music",
      "image": "images/b31.webp"
    },
    {
      "id": "b32",
      "name": "Set Instrument",
      "label": "Επιλογή οργάνου",
      "description": "Ορίζει το όργανο που χρησιμοποιεί το Play Note.",
      "params": "Όργανο.",
      "example": "Επίλεξε Piano.",
      "source": 35,
      "kind": "Music",
      "image": "images/b32.webp"
    },
    {
      "id": "b33",
      "name": "Set Tempo",
      "label": "Ορισμός ρυθμού",
      "description": "Ορίζει τον ρυθμό σε beats ανά λεπτό (bpm).",
      "params": "Bpm.",
      "example": "Στα 60 bpm κάθε beat διαρκεί 1 δευτερόλεπτο.",
      "source": 35,
      "kind": "Music",
      "image": "images/b33.webp"
    },
    {
      "id": "b34",
      "name": "Change Tempo",
      "label": "Μεταβολή ρυθμού",
      "description": "Αλλάζει τον ήδη ορισμένο ρυθμό κατά την τιμή που δίνεται.",
      "params": "Διαφορά bpm.",
      "example": "Από 60 bpm πρόσθεσε 20 bpm.",
      "source": 36,
      "kind": "Music",
      "image": "images/b34.webp"
    },
    {
      "id": "b35",
      "name": "Tempo",
      "label": "Ανάγνωση ρυθμού",
      "description": "Επιστρέφει τον τρέχοντα ορισμένο ρυθμό.",
      "params": "Χωρίς παράμετρο.",
      "example": "Μετά από Set Tempo 60 επιστρέφει 60.",
      "source": 36,
      "kind": "Music",
      "image": "images/b35.webp"
    },
    {
      "id": "b36",
      "name": "Plot Value on Line",
      "label": "Καταγραφή τιμής σε γραμμή",
      "description": "Καταγράφει την τιμή σε σχέση με τον τρέχοντα χρόνο στη γραμμή του επιλεγμένου χρώματος.",
      "params": "Τιμή, χρώμα γραμμής.",
      "example": "Κατάγραψε 0 στη μπλε γραμμή.",
      "source": 36,
      "kind": "Line Graph",
      "image": "images/b36.webp"
    },
    {
      "id": "b37",
      "name": "Line Value",
      "label": "Στατιστική τιμή γραμμής",
      "description": "Επιστρέφει την ελάχιστη, μέγιστη, μέση ή τελευταία τιμή της γραμμής.",
      "params": "Τύπος τιμής, χρώμα.",
      "example": "Διάβασε την ελάχιστη τιμή της μπλε γραμμής.",
      "source": 36,
      "kind": "Line Graph",
      "image": "images/b37.webp"
    },
    {
      "id": "b38",
      "name": "Clear Line",
      "label": "Καθαρισμός γραμμής",
      "description": "Διαγράφει τα δεδομένα μόνο της επιλεγμένης γραμμής.",
      "params": "Χρώμα γραμμής.",
      "example": "Καθάρισε τη μπλε γραμμή.",
      "source": 37,
      "kind": "Line Graph",
      "image": "images/b38.webp"
    },
    {
      "id": "b39",
      "name": "Clear Line Graph",
      "label": "Καθαρισμός γραφήματος",
      "description": "Διαγράφει όλα τα δεδομένα του γραφήματος γραμμών.",
      "params": "Χωρίς παράμετρο.",
      "example": "Καθάρισε όλες τις γραμμές πριν από νέα καταγραφή.",
      "source": 37,
      "kind": "Line Graph",
      "image": "images/b39.webp"
    },
    {
      "id": "b40",
      "name": "Line Graph Timer",
      "label": "Χρονόμετρο γραφήματος",
      "description": "Επιστρέφει δευτερόλεπτα από την έναρξη ή τον τελευταίο μηδενισμό του χρονομέτρου γραφήματος.",
      "params": "Χωρίς παράμετρο.",
      "example": "Διάβασε τον χρόνο καταγραφής.",
      "source": 37,
      "kind": "Line Graph",
      "image": "images/b40.webp"
    },
    {
      "id": "b41",
      "name": "Reset Line Graph Timer",
      "label": "Μηδενισμός χρονομέτρου γραφήματος",
      "description": "Επαναφέρει τον χρόνο του γραφήματος στο 0.",
      "params": "Χωρίς παράμετρο.",
      "example": "Μηδένισε τον χρόνο πριν από νέα μέτρηση.",
      "source": 37,
      "kind": "Line Graph",
      "image": "images/b41.webp"
    },
    {
      "id": "b42",
      "name": "Show Line Graph Fullscreen",
      "label": "Εμφάνιση γραφήματος γραμμών",
      "description": "Εμφανίζει το γράφημα σε πλήρη οθόνη ή σε παράθυρο.",
      "params": "Τρόπος εμφάνισης.",
      "example": "Επίλεξε Fullscreen.",
      "source": 37,
      "kind": "Line Graph",
      "image": "images/b42.webp"
    },
    {
      "id": "b43",
      "name": "Hide Line Graph",
      "label": "Απόκρυψη γραφήματος γραμμών",
      "description": "Ο τίτλος και το ορατό τμήμα του block δηλώνουν απόκρυψη του γραφήματος. Η περιγραφή και το κάτω μέρος της εικόνας λείπουν.",
      "params": "Δεν τεκμηριώνεται πλήρως.",
      "example": "Η εικόνα δεν είναι πλήρης στην πηγή.",
      "source": 37,
      "kind": "Line Graph",
      "image": null
    },
    {
      "id": "b44",
      "name": "Change Bar Value by",
      "label": "Μεταβολή τιμής ράβδου",
      "description": "Αυξάνει ή μειώνει την τιμή της επιλεγμένης ράβδου κατά το ποσό που ορίζεται.",
      "params": "Χρώμα, μεταβολή.",
      "example": "Πρόσθεσε 1 στη μπλε ράβδο.",
      "source": 38,
      "kind": "Bar Graph",
      "image": "images/b44.webp"
    },
    {
      "id": "b45",
      "name": "Set Bar Value to",
      "label": "Ορισμός τιμής ράβδου",
      "description": "Ορίζει την τιμή της επιλεγμένης ράβδου.",
      "params": "Χρώμα, τιμή.",
      "example": "Όρισε τη μπλε ράβδο στο 1.",
      "source": 38,
      "kind": "Bar Graph",
      "image": "images/b45.webp"
    },
    {
      "id": "b46",
      "name": "Bar Value",
      "label": "Ανάγνωση τιμής ράβδου",
      "description": "Επιστρέφει την τιμή της επιλεγμένης ράβδου.",
      "params": "Χρώμα.",
      "example": "Διάβασε την τιμή της μπλε ράβδου.",
      "source": 38,
      "kind": "Bar Graph",
      "image": "images/b46.webp"
    },
    {
      "id": "b47",
      "name": "Clear Bar Graph",
      "label": "Μηδενισμός ράβδων",
      "description": "Ορίζει όλες τις τιμές των ράβδων στο 0.",
      "params": "Χωρίς παράμετρο.",
      "example": "Μηδένισε το γράφημα πριν από νέα καταμέτρηση.",
      "source": 38,
      "kind": "Bar Graph",
      "image": "images/b47.webp"
    },
    {
      "id": "b48",
      "name": "Show Bar Graph Fullscreen",
      "label": "Εμφάνιση ραβδογράμματος",
      "description": "Εμφανίζει το ραβδόγραμμα σε πλήρη οθόνη ή σε παράθυρο.",
      "params": "Τρόπος εμφάνισης.",
      "example": "Επίλεξε Fullscreen.",
      "source": 38,
      "kind": "Bar Graph",
      "image": "images/b48.webp"
    },
    {
      "id": "b49",
      "name": "Hide Bar Graph",
      "label": "Απόκρυψη ραβδογράμματος",
      "description": "Το block και ο τίτλος δείχνουν απόκρυψη ραβδογράμματος. Η περιγραφή της πηγής αναφέρει Line Graph, οπότε υπάρχει ασυνέπεια.",
      "params": "Χωρίς ορατή παράμετρο.",
      "example": "Χρησιμοποίησε το block σύμφωνα με την ονομασία του· η λειτουργία δεν δοκιμάστηκε.",
      "source": 39,
      "kind": "Bar Graph",
      "image": "images/b49.webp"
    },
    {
      "id": "b50",
      "name": "Write on Display for Seconds",
      "label": "Κείμενο για ορισμένο χρόνο",
      "description": "Εμφανίζει κείμενο στο παράθυρο Display και σταματά προσωρινά την ακολουθία για τον καθορισμένο χρόνο.",
      "params": "Κείμενο, δευτερόλεπτα.",
      "example": "Εμφάνισε Hello για 2 δευτερόλεπτα.",
      "source": 39,
      "kind": "Display",
      "image": "images/b50.webp"
    },
    {
      "id": "b51",
      "name": "Write on Display",
      "label": "Εμφάνιση κειμένου",
      "description": "Εμφανίζει κείμενο στο παράθυρο Display.",
      "params": "Κείμενο.",
      "example": "Εμφάνισε Hello.",
      "source": 39,
      "kind": "Display",
      "image": "images/b51.webp"
    },
    {
      "id": "b52",
      "name": "Set Image on Display for Seconds",
      "label": "Εικόνα για ορισμένο χρόνο",
      "description": "Εμφανίζει εικόνα και σταματά προσωρινά την ακολουθία για καθορισμένο χρόνο.",
      "params": "Εικόνα, δευτερόλεπτα.",
      "example": "Εμφάνισε Beach για 2 δευτερόλεπτα.",
      "source": 40,
      "kind": "Display",
      "image": "images/b52.webp"
    },
    {
      "id": "b53",
      "name": "Set Image on Display",
      "label": "Εμφάνιση εικόνας",
      "description": "Εμφανίζει την επιλεγμένη εικόνα στο παράθυρο Display.",
      "params": "Εικόνα.",
      "example": "Εμφάνισε Beach.",
      "source": 40,
      "kind": "Display",
      "image": "images/b53.webp"
    },
    {
      "id": "b54",
      "name": "Next Image",
      "label": "Επόμενη εικόνα",
      "description": "Εμφανίζει την επόμενη εικόνα του project.",
      "params": "Χωρίς παράμετρο.",
      "example": "Προχώρησε στην επόμενη εικόνα.",
      "source": 40,
      "kind": "Display",
      "image": "images/b54.webp"
    },
    {
      "id": "b55",
      "name": "Show Display Fullscreen/Window",
      "label": "Εμφάνιση οθόνης",
      "description": "Εμφανίζει το περιεχόμενο του Display σε πλήρη οθόνη ή παράθυρο.",
      "params": "Τρόπος εμφάνισης.",
      "example": "Επίλεξε Fullscreen.",
      "source": 40,
      "kind": "Display",
      "image": "images/b55.webp"
    },
    {
      "id": "b56",
      "name": "Hide Display",
      "label": "Απόκρυψη οθόνης",
      "description": "Κρύβει το παράθυρο Display.",
      "params": "Χωρίς παράμετρο.",
      "example": "Κλείσε την προβολή Display.",
      "source": 40,
      "kind": "Display",
      "image": "images/b56.webp"
    }
  ],
  "questions": [
    {
      "type": "text",
      "q": "Τι χρειάζονται οι εντολές Weather για να λαμβάνουν προβλέψεις;",
      "options": [
        "Σύνδεση στο διαδίκτυο.",
        "Μόνο αισθητήρα χρώματος.",
        "Μόνο κινητήρα."
      ],
      "answer": 0,
      "why": "Η πηγή αναφέρει ότι οι προβλέψεις λαμβάνονται online."
    },
    {
      "type": "text",
      "q": "Η πρόγνωση μετακινείται από τις 10:00 στις 16:00. Τι επιστρέφει η εντολή;",
      "options": [
        "16",
        "6",
        "10"
      ],
      "answer": 1,
      "why": "Η διαφορά είναι 6 ώρες.",
      "context": [
        "b12"
      ]
    },
    {
      "type": "text",
      "q": "Ποια ρύθμιση διακόπτει την ισχύ του κινητήρα κατά το σταμάτημα;",
      "options": [
        "Brake",
        "Hold position",
        "Coast"
      ],
      "answer": 2,
      "why": "Coast σημαίνει διακοπή ισχύος.",
      "context": [
        "b18"
      ]
    },
    {
      "type": "text",
      "q": "Τι ορίζουν τα δύο ποσοστά στην εικόνα;",
      "options": [
        "Ταχύτητες αριστερού και δεξιού κινητήρα.",
        "Δύο χρόνους αναμονής.",
        "Δύο χρώματα."
      ],
      "answer": 0,
      "why": "Το πρώτο είναι για τον αριστερό και το δεύτερο για τον δεξιό κινητήρα.",
      "context": [
        "b20"
      ]
    },
    {
      "type": "text",
      "q": "Ποιο είναι το εύρος μιας ακατέργαστης τιμής χρώματος;",
      "options": [
        "0–100",
        "0–255",
        "0–360"
      ],
      "answer": 1,
      "why": "Η πηγή ορίζει 0–255 για κάθε κανάλι.",
      "context": [
        "b23"
      ]
    },
    {
      "type": "text",
      "q": "Στα 60 bpm πόσο διαρκεί ένα beat;",
      "options": [
        "60 δευτερόλεπτα.",
        "Μισό δευτερόλεπτο.",
        "1 δευτερόλεπτο."
      ],
      "answer": 2,
      "why": "60 beats ανά λεπτό = ένα beat ανά δευτερόλεπτο.",
      "context": [
        "b33"
      ]
    },
    {
      "type": "text",
      "q": "Τι κάνει το Clear Line;",
      "options": [
        "Καθαρίζει μόνο την επιλεγμένη γραμμή.",
        "Μηδενίζει όλες τις ράβδους.",
        "Σταματά τον κινητήρα."
      ],
      "answer": 0,
      "why": "Το Clear Line αφαιρεί τα δεδομένα της επιλεγμένης γραμμής.",
      "context": [
        "b38"
      ]
    },
    {
      "type": "text",
      "q": "Μια ράβδος έχει τιμή 5. Αν την αλλάξουμε κατά 1, ποια είναι η νέα τιμή;",
      "options": [
        "1",
        "6",
        "5"
      ],
      "answer": 1,
      "why": "Η μεταβολή προστίθεται στην προηγούμενη τιμή.",
      "context": [
        "b44"
      ]
    },
    {
      "type": "text",
      "q": "Τι συμβαίνει με την εντολή της εικόνας;",
      "options": [
        "Εμφανίζει εικόνα χωρίς αναμονή.",
        "Κρύβει το Hub.",
        "Εμφανίζει κείμενο για 2 δευτερόλεπτα και περιμένει."
      ],
      "answer": 2,
      "why": "Η ακολουθία περιμένει για τον καθορισμένο χρόνο.",
      "context": [
        "b50"
      ]
    },
    {
      "type": "text",
      "q": "Ποια εντολή επιστρέφει τον χρόνο καταγραφής σε δευτερόλεπτα;",
      "options": [
        "Line Graph Timer",
        "Bar Value",
        "Forecast Location"
      ],
      "answer": 0,
      "why": "Το Line Graph Timer επιστρέφει τον χρόνο από την έναρξη ή τον μηδενισμό.",
      "context": [
        "b40"
      ]
    }
  ]
};
