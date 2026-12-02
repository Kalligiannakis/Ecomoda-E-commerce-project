const ecomodaLanguagePairs = [
    ["Search products...", "Αναζήτηση προϊόντων..."],
    ["Search", "Αναζήτηση"],
    ["Main navigation", "Κύρια πλοήγηση"],
    ["ShopAdmin", "Διαχείριση καταστήματος"],
    ["Dashboard", "Πίνακας ελέγχου"],
    ["Order Management", "Διαχείριση παραγγελιών"],
    ["Reports", "Αναφορές"],
    ["Sales", "Πωλήσεις"],
    ["Products", "Προϊόντα"],
    ["Others", "Άλλα"],
    ["Settings", "Ρυθμίσεις"],
    ["Get Help", "Βοήθεια"],
    ["Sign Out", "Έξοδος από λογαριασμό"],
    ["Log Out", "Αποσύνδεση"],
    ["Switch to dark mode", "Ενεργοποίηση σκοτεινής λειτουργίας"],
    ["Switch to light mode", "Ενεργοποίηση φωτεινής λειτουργίας"],
    ["Switch to Greek", "Μετάβαση στα Ελληνικά"],
    ["Switch to English", "Μετάβαση στα Αγγλικά"],
    ["Ecomoda logo", "Λογότυπο Ecomoda"],
    ["Welcome!", "Καλώς ήρθατε!"],
    ["Here's what's happening with your Ecomoda store over the last 30 days.", "Δείτε τι συνέβη στο κατάστημά σας τις τελευταίες 30 ημέρες."],
    ["Sales summary", "Σύνοψη πωλήσεων"],
    ["Total Revenue", "Συνολικά έσοδα"],
    ["Total Orders", "Σύνολο παραγγελιών"],
    ["Average Order Value", "Μέση αξία παραγγελίας"],
    ["Last 30 days", "Τελευταίες 30 ημέρες"],
    ["Sales Overview · Last 30 days", "Επισκόπηση πωλήσεων · Τελευταίες 30 ημέρες"],
    ["Weekly revenue for the last 30 days", "Εβδομαδιαία έσοδα τελευταίων 30 ημερών"],
    ["Recent Order Status", "Πρόσφατη κατάσταση παραγγελιών"],
    ["Recent Activity", "Πρόσφατη δραστηριότητα"],
    ["Recent Orders", "Πρόσφατες παραγγελίες"],
    ["Order ID", "Κωδικός παραγγελίας"],
    ["Customer Name", "Όνομα πελάτη"],
    ["Date", "Ημερομηνία"],
    ["Status", "Κατάσταση"],
    ["Total", "Σύνολο"],
    ["Messaging Hub", "Κέντρο μηνυμάτων"],
    ["View All", "Προβολή όλων"],
    ["Customer message threads", "Συνομιλίες πελατών"],
    ["Selected customer conversation", "Επιλεγμένη συνομιλία πελάτη"],
    ["Order #ORD-1001 · status update", "Παραγγελία #ORD-1001 · ενημέρωση κατάστασης"],
    ["Order #ORD-1002 · completed", "Παραγγελία #ORD-1002 · ολοκληρώθηκε"],
    ["Order #ORD-1003 · cancelled", "Παραγγελία #ORD-1003 · ακυρώθηκε"],
    ["Hi, could you let me know the status of my order?", "Γεια σας, μπορείτε να με ενημερώσετε για την κατάσταση της παραγγελίας μου;"],
    ["Your order is currently in progress. We’ll share another update when it ships.", "Η παραγγελία σας βρίσκεται σε εξέλιξη. Θα σας ενημερώσουμε ξανά όταν αποσταλεί."],
    ["Reply to customer", "Απάντηση στον πελάτη"],
    ["Send", "Αποστολή"],
    ["Statistics", "Στατιστικά"],
    ["Analyze your store's performance", "Αναλύστε την απόδοση του καταστήματός σας"],
    ["Timeframe:", "Χρονική περίοδος:"],
    ["Last 7 days", "Τελευταίες 7 ημέρες"],
    ["This Year", "Φέτος"],
    ["KPI Cards", "Κάρτες βασικών δεικτών"],
    ["Customer Growth Rate", "Ρυθμός αύξησης πελατών"],
    ["Per order", "Ανά παραγγελία"],
    ["Cross cursor to see details", "Περάστε τον δείκτη για λεπτομέρειες"],
    ["Sales Chart", "Γράφημα πωλήσεων"],
    ["Product Storage", "Αποθήκη προϊόντων"],
    ["Manage your clothing inventory", "Διαχειριστείτε το απόθεμα ρούχων"],
    ["Stock Statistics", "Στατιστικά αποθέματος"],
    ["All clothing codes", "Σύνολο προϊόντων"],
    ["Available clothes", "Διαθέσιμα προϊόντα"],
    ["Low stock", "Χαμηλό απόθεμα"],
    ["Clothes with 1 to 5 stock", "Προϊόντα με απόθεμα 1 έως 5 τεμάχια"],
    ["Sold Out (Out of Stock)", "Εξαντλημένα προϊόντα"],
    ["Need order", "Χρειάζονται αναπαραγγελία"],
    ["+Add Product", "+ Πρόσθεσε Προϊόν"],
    ["+ Add Product", "+ Πρόσθεσε Προϊόν"],
    ["Add New Product", "Προσθήκη νέου προϊόντος"],
    ["Product Name (e.g. Organic Linen Shirt)", "Όνομα προϊόντος (π.χ. λινό πουκάμισο)"],
    ["Clothing Category", "Κατηγορία ρούχων"],
    ["Shirts & T-Shirts", "Πουκάμισα & T-Shirts"],
    ["Trousers & Jeans", "Παντελόνια & τζιν"],
    ["Dress & Skirts", "Φορέματα & φούστες"],
    ["Coats & Jackets", "Παλτό & ζακέτες"],
    ["Size", "Μέγεθος"],
    ["One Size", "Ένα μέγεθος"],
    ["Price (€)", "Τιμή (€)"],
    ["Stock (stk.)", "Απόθεμα (τεμ.)"],
    ["👕 Shirt / T-Shirt", "👕 Πουκάμισο / T-Shirt"],
    ["👖 Trousers / Jeans", "👖 Παντελόνι / τζιν"],
    ["👗 Dress / Skirts", "👗 Φόρεμα / φούστα"],
    ["🧥 Coat / Jacket", "🧥 Παλτό / ζακέτα"],
    ["🧣 Knitted / Sweater", "🧣 Πλεκτό / πουλόβερ"],
    ["Save", "Αποθήκευση"],
    ["Search for products or categories...", "Αναζήτηση προϊόντων ή κατηγοριών..."],
    ["Product Category Filter", "Φίλτρο κατηγορίας προϊόντων"],
    ["All Categories", "Όλες οι κατηγορίες"],
    ["Stock Filter", "Φίλτρο αποθέματος"],
    ["Full Stock", "Όλο το απόθεμα"],
    ["Low Stock (≤10)", "Χαμηλό απόθεμα (≤10)"],
    ["Sold Out (0)", "Εξαντλημένα (0)"],
    ["List of Fashion Items", "Λίστα προϊόντων μόδας"],
    ["Sales & Transactions", "Πωλήσεις & συναλλαγές"],
    ["Monitor daily payment methods", "Παρακολουθήστε τους ημερήσιους τρόπους πληρωμής"],
    ["Turnover Data", "Στοιχεία τζίρου"],
    ["Today's turnover", "Τζίρος σήμερα"],
    ["0 transactions today", "0 συναλλαγές σήμερα"],
    ["Weekly Turnover", "Τζίρος εβδομάδας"],
    ["Total for the week", "Συνολικός τζίρος εβδομάδας"],
    ["Most Popular Payment Method", "Δημοφιλέστερος τρόπος πληρωμής"],
    ["Based on recent sales", "Βάσει πρόσφατων πωλήσεων"],
    ["Recent sales", "Πρόσφατες πωλήσεις"],
    ["+ New Transaction", "+ Νέα συναλλαγή"],
    ["Client's Name", "Όνομα πελάτη"],
    ["Product (e.g., Red Dress)", "Προϊόν (π.χ. κόκκινο φόρεμα)"],
    ["Amount (€)", "Ποσό (€)"],
    ["Submit", "Καταχώριση"],
    ["Search customer, product or code...", "Αναζήτηση πελάτη, προϊόντος ή κωδικού..."],
    ["All", "Όλα"],
    ["Credit Card", "Πιστωτική Κάρτα"],
    ["Cash On Delivery", "Αντικαταβολή"],
    ["Transaction ID", "Κωδικός συναλλαγής"],
    ["Customer", "Πελάτης"],
    ["Product", "Προϊόν"],
    ["Date & Time", "Ημερομηνία & ώρα"],
    ["Payment Method", "Τρόπος πληρωμής"],
    ["Amount", "Ποσό"],
    ["Settings - Ecomoda Commerce", "Ρυθμίσεις - Ecomoda Commerce"],
    ["Products - Ecomoda Commerce", "Προϊόντα - Ecomoda Commerce"],
    ["Get Help - Ecomoda Commerce", "Βοήθεια - Ecomoda Commerce"],
    ["Manage administrator profile", "Διαχείριση προφίλ διαχειριστή"],
    ["Reset Defaults", "Επαναφορά προεπιλογών"],
    ["Profile Summary", "Σύνοψη προφίλ"],
    ["👤 Profile Details", "👤 Στοιχεία προφίλ"],
    ["Administrator Name", "Όνομα διαχειριστή"],
    ["Email Address", "Διεύθυνση email"],
    ["Support Phone Number", "Αριθμός τηλεφώνου υποστήριξης"],
    ["Save Profile", "Αποθήκευση προφίλ"],
    ["🏪 Store Settings", "🏪 Ρυθμίσεις καταστήματος"],
    ["Store Name", "Όνομα καταστήματος"],
    ["Store Currency", "Νόμισμα καταστήματος"],
    ["Free Shipping Limit (€)", "Όριο δωρεάν αποστολής (€)"],
    ["🎨 Appearance & Notifications", "🎨 Εμφάνιση & ειδοποιήσεις"],
    ["Dark Mode", "Σκοτεινή λειτουργία"],
    ["Relax your eyes in soldier", "Ξεκουράστε τα μάτια σας με τη σκοτεινή λειτουργία"],
    ["Low Stock Notifications", "Ειδοποιήσεις χαμηλού αποθέματος"],
    ["Notification when an item falls under 5 units", "Ειδοποίηση όταν ένα προϊόν πέσει κάτω από 5 τεμάχια"],
    ["Order Sound Notifications", "Ηχητικές ειδοποιήσεις παραγγελιών"],
    ["Play sound on each new customer order", "Αναπαραγωγή ήχου για κάθε νέα παραγγελία πελάτη"],
    ["🔒 Change Password", "🔒 Αλλαγή κωδικού πρόσβασης"],
    ["Current Password", "Τρέχων κωδικός πρόσβασης"],
    ["New Password (minimum 6 characters)", "Νέος κωδικός πρόσβασης (τουλάχιστον 6 χαρακτήρες)"],
    ["New Password", "Νέος κωδικός πρόσβασης"],
    ["Confirm New Password", "Επιβεβαίωση νέου κωδικού πρόσβασης"],
    ["Update Password", "Ενημέρωση κωδικού πρόσβασης"],
    ["Get Help - Ecomoda Commerce", "Βοήθεια - Ecomoda Commerce"],
    ["How can we help you today?", "Πώς μπορούμε να σας βοηθήσουμε σήμερα;"],
    ["Search for answers (e.g., returns, inventory, orders)...", "Αναζητήστε απαντήσεις (π.χ. επιστροφές, απόθεμα, παραγγελίες)..."],
    ["Contact Methods", "Τρόποι επικοινωνίας"],
    ["Support Phone", "Τηλέφωνο υποστήριξης"],
    ["+30 210 1234567 (Mon-Fri, 09:00 - 18:00)", "+30 210 1234567 (Δευτέρα-Παρασκευή, 09:00 - 18:00)"],
    ["IT Support Email", "Email τεχνικής υποστήριξης"],
    ["support@ecomoda.gr (Απάντηση εντός 2 ωρών)", "support@ecomoda.gr (Reply within 2 hours)"],
    ["Store Status", "Κατάσταση καταστήματος"],
    ["The server is running smoothly (100%)", "Ο διακομιστής λειτουργεί κανονικά (100%)"],
    ["Υποβολή Αιτήματος Υποστήριξης", "Submit a Support Request"],
    ["Θέμα Αιτήματος", "Request Subject"],
    ["π.χ. Πρόβλημα με εκτύπωση voucher", "e.g. Problem printing a voucher"],
    ["Category", "Κατηγορία"],
    ["Technical Issue", "Τεχνικό πρόβλημα"],
    ["Payments & Revenue", "Πληρωμές & έσοδα"],
    ["Inventory", "Απόθεμα"],
    ["Account", "Λογαριασμός"],
    ["Priority", "Προτεραιότητα"],
    ["Normal", "Κανονική"],
    ["High", "Υψηλή"],
    ["Emergent", "Επείγουσα"],
    ["What is the Problem?", "Ποιο είναι το πρόβλημα;"],
    ["Describe the issue you are facing...", "Περιγράψτε το πρόβλημα που αντιμετωπίζετε..."],
    ["Submit Request", "Υποβολή αιτήματος"],
    ["My previous Tickets", "Τα προηγούμενα αιτήματά μου"],
    ["Actions", "Ενέργειες"],
    ["Total Amount", "Συνολικό ποσό"],
    ["Filter", "Φίλτρο"],
    ["In progress", "Σε εξέλιξη"],
    ["Completed", "Ολοκληρωμένη"],
    ["Cancelled", "Ακυρωμένη"],
    ["Open", "Ανοιχτό"],
    ["Ανοιχτό", "Open"],
    ["Active", "Ενεργό"],
    ["Ενεργό", "Active"],
    ["Φίλτρα Παραγγελιών", "Order Filters"],
    ["Αναζήτηση με ID ή Όνομα Πελάτη...", "Search by ID or Customer Name..."],
    ["Αναζήτηση παραγγελίας", "Search orders"],
    ["Κωδικός συναλλαγής", "Transaction ID"],
    ["Πελάτης", "Customer"],
    ["Προϊόν", "Product"],
    ["Ημερομηνία & ώρα", "Date & Time"],
    ["Τρόπος πληρωμής", "Payment Method"],
    ["Ποσό", "Amount"],
    ["Τζίρος σήμερα", "Today's turnover"],
    ["0 συναλλαγές σήμερα", "0 transactions today"],
    ["Τζίρος εβδομάδας", "Weekly Turnover"],
    ["Συνολικός τζίρος εβδομάδας", "Total for the week"],
    ["Δημοφιλέστερος τρόπος πληρωμής", "Most Popular Payment Method"],
    ["Βάσει πρόσφατων πωλήσεων", "Based on recent sales"],
    ["Νέα συναλλαγή", "New Transaction"],
    ["Όνομα πελάτη", "Client's Name"],
    ["Προϊόν (π.χ. κόκκινο φόρεμα)", "Product (e.g., Red Dress)"],
    ["Αναζήτηση πελάτη, προϊόντος ή κωδικού...", "Search customer, product or code..."],
    ["Όλα", "All"],
    ["Καταχώριση", "Submit"],
    ["Σύνολο προϊόντων", "All clothing codes"],
    ["Διαθέσιμα προϊόντα", "Available clothes"],
    ["Χαμηλό απόθεμα", "Low stock"],
    ["Προϊόντα με απόθεμα 1 έως 5 τεμάχια", "Clothes with 1 to 5 stock"],
    ["Εξαντλημένα προϊόντα", "Sold Out (Out of Stock)"],
    ["Χρειάζονται αναπαραγγελία", "Need order"],
    ["Πλεκτή ζακέτα από ανακυκλωμένο μαλλί", "Knitted Recycled Wool Cardigan"],
    ["Άνετο chino παντελόνι από ίνες μπαμπού", "Bamboo Fiber Relaxed Chinos"],
    ["Oversized φούτερ από ύφασμα κάνναβης", "Hemp Fleece Oversized Hoodie"],
    ["Καλοκαιρινό midi φόρεμα από οικολογικό λινό", "Eco Linen Summer Midi Dress"],
    ["Ψηλόμεσο τζιν από ανακυκλωμένο denim", "Recycled Denim High-Waist Jeans"],
    ["Βασικό T-shirt από βιολογικό βαμβάκι", "Organic Cotton Basic T-Shirt"],
    ["Πουκάμισα & T-Shirts", "Shirts & T-Shirts"],
    ["Παντελόνια & τζιν", "Trousers & Jeans"],
    ["Φορέματα & φούστες", "Dress & Skirts"],
    ["Παλτό & ζακέτες", "Coats & Jackets"],
    ["Ένα μέγεθος", "One Size"],
    ["Τιμή (€)", "Price (€)"],
    ["Απόθεμα (τεμ.)", "Stock (stk.)"],
    ["Προσθήκη νέου προϊόντος", "Add New Product"],
    ["Βασικό T-shirt από βιολογικό βαμβάκι", "Organic Cotton Basic T-Shirt"],
    ["+ Πρόσθεσε Προϊόν", "+Add Product"],
    ["Όνομα προϊόντος (π.χ. λινό πουκάμισο)", "Product Name (e.g. Organic Linen Shirt)"],
    ["Αναζήτηση προϊόντων ή κατηγοριών...", "Search for products or categories..."],
    ["Όλες οι κατηγορίες", "All Categories"],
    ["Μπλούζες & T-Shirts", "Shirts & T-Shirts"],
    ["Παντελόνια & Jeans", "Trousers & Jeans"],
    ["Φορέματα & Φούστες", "Dress & Skirts"],
    ["Πανωφόρια & Ζακέτες", "Coats & Jackets"],
    ["Εξαντλημένο (0 τεμ.)", "Sold Out (0 pcs)"],
    ["Ευρώ (€)", "Euro (€)"],
    ["Δολάριο ($)", "US Dollar ($)"],
    ["Λίρα (£)", "Pound (£)"],
    ["Size:", "Μέγεθος:"],
    ["Σε εξέλιξη", "In progress"],
    ["Ολοκληρωμένη", "Completed"],
    ["Ακυρωμένη", "Cancelled"],
    ["Αδύνατη σύνδεση με την Αποθήκη", "Unable to connect to inventory"],
    ["Βεβαιώσου ότι τρέχει ο server για να φορτωθεί ο κατάλογος ρούχων.", "Make sure the server is running to load the clothing catalog."],
    ["Δεν βρέθηκαν ρούχα με αυτά τα κριτήρια", "No products match these filters"],
    ["Ο κατάλογος ρούχων είναι κενός", "The product catalog is empty"],
    ["Δοκίμασε να καθαρίσεις τα φίλτρα αναζήτησης.", "Try clearing the search filters."],
    ["Ξεκίνα προσθέτοντας το πρώτο είδος ρουχισμού στην αποθήκη.", "Start by adding the first clothing item to inventory."],
    ["+ Προσθήκη Πρώτου Ρούχου", "+ Add First Product"],
    ["Απόθεμα", "Stock"],
    ["Διαγραφή", "Delete"],
    ["Δεν υπάρχουν πωλήσεις", "No sales yet"],
    ["Το γράφημα θα ενημερωθεί μόλις καταχωρηθεί η πρώτη παραγγελία.", "The chart will update when the first order is placed."],
    ["Καμία παραγγελία", "No orders"],
    ["Δεν υπάρχουν δεδομένα κατάστασης ακόμα.", "There is no order status data yet."],
    ["Καμία πρόσφατη κίνηση", "No recent activity"],
    ["Οι νέες παραγγελίες και αλλαγές αποθέματος θα εμφανίζονται εδώ.", "New orders and stock changes will appear here."],
    ["Κατάσταση:", "Status:"],
    ["Δεν υπάρχουν πρόσφατες παραγγελίες", "There are no recent orders"],
    ["Μόλις γίνει η πρώτη παραγγελία, θα εμφανιστεί αυτόματα εδώ.", "The first order will appear here automatically."],
    ["Αδυναμία σύνδεσης με το Backend", "Unable to connect to the backend"],
    ["Βεβαιώσου ότι τρέχει το", "Make sure"],
    ["και άνοιξε το", "is running and open"],
    ["Αδυναμία φόρτωσης πωλήσεων", "Unable to load sales"],
    ["Έλεγξε τη σύνδεση με τον Express server.", "Check the connection to the Express server."],
    ["Δεν βρέθηκαν συναλλαγές", "No transactions found"],
    ["Καταχώρησε μια νέα πώληση παραπάνω ή άλλαξε το φίλτρο τρόπου πληρωμής.", "Add a new sale above or change the payment method filter."],
    ["Αδυναμία φόρτωσης παραγγελιών", "Unable to load orders"],
    ["Έλεγξε ότι ο Express server τρέχει κανονικά.", "Check that the Express server is running."],
    ["Δεν βρέθηκαν παραγγελίες", "No orders found"],
    ["Δεν υπάρχουν ακόμη παραγγελίες", "There are no orders yet"],
    ["Δοκίμασε διαφορετικούς όρους αναζήτησης ή άλλαξε το φίλτρο.", "Try different search terms or change the filter."],
    ["Οι νέες παραγγελίες πελατών θα εμφανιστούν εδώ αυτόματα.", "New customer orders will appear here automatically."],
    ["Αδυναμία φόρτωσης αιτημάτων", "Unable to load support requests"],
    ["Έλεγξε τη σύνδεση με τον server.", "Check the connection to the server."],
    ["Κανένα ανοιχτό αίτημα", "No open requests"],
    ["Δεν έχεις υποβάλει ακόμη κάποιο αίτημα τεχνικής υποστήριξης.", "You have not submitted a support request yet."],
    ["Κατηγορία:", "Category:"],
    ["Αναμονή σύνδεσης με το Backend", "Waiting for backend connection"],
    ["Βεβαιώσου ότι τρέχει το Backend.", "Make sure the backend is running."],
    ["Αναζήτηση", "Search"],
    ["Πληκτρολογεί...", "is typing..."],
    ["Η παραγγελία σας παραδόθηκε στην courier 🚚", "Your order has been handed to the courier 🚚"],
    ["Ετοιμάζουμε το δέμα σας σήμερα 📦", "We are preparing your parcel today 📦"],
    ["Ευχαριστούμε πολύ για την προτίμηση! 🌿", "Thank you for choosing us! 🌿"],
    ["Τέλεια, ευχαριστώ πολύ για την άμεση ενημέρωση!", "Great, thank you for the quick update!"],
    ["Ευχαριστώ πολύ! Αναμένω το δέμα.", "Thank you! I am waiting for the parcel."],
    ["Υπέροχα, καλή συνέχεια στην ομάδα σας!", "Wonderful, have a great day!"],
    ["Ολοκληρωμένη", "Completed"],
    ["Ακυρωμένη", "Cancelled"],
    ["Σε εξέλιξη", "In progress"],
    ["Week 1", "Εβδομάδα 1"],
    ["Week 2", "Εβδομάδα 2"],
    ["Week 3", "Εβδομάδα 3"],
    ["This Week", "Αυτή την εβδομάδα"],
    ["Δευ", "Mon"],
    ["Τρι", "Tue"],
    ["Τετ", "Wed"],
    ["Σήμερα (Live)", "Today (Live)"],
    ["Εβδ 1", "Week 1"],
    ["Εβδ 2", "Week 2"],
    ["Εβδ 3", "Week 3"],
    ["Τρέχουσα", "Current"],
    ["Αυγ", "Aug"],
    ["Σεπ", "Sep"],
    ["Νοε (Live)", "Nov (Live)"],
    ["Λεπτομέρειες", "Details"],
    ["Αλλαγή Κατάστασης", "Change Status"],
    ["Εξαντλημένο (0 τεμ.)", "Sold Out (0 pcs)"],
    ["Η αποσύνδεση ολοκληρώθηκε. Τα δεδομένα της τρέχουσας συνεδρίας διαγράφηκαν.", "You have been logged out. Current session data has been cleared."],
    ["Θέλεις σίγουρα να αποσυνδεθείς από το Ecomoda Admin;", "Are you sure you want to log out of Ecomoda Admin?"],
    ["Θέλεις να επαναφέρεις όλες τις ρυθμίσεις στις αρχικές τιμές;", "Do you want to reset all settings to their defaults?"],
    ["✔ Το προφίλ διαχειριστή αποθηκεύτηκε!", "✔ Administrator profile saved!"],
    ["✔ Οι ρυθμίσεις καταστήματος αποθηκεύτηκαν!", "✔ Store settings saved!"],
    ["🎨 Η εμφάνιση ενημερώθηκε!", "🎨 Appearance updated!"],
    ["🔔 Οι ειδοποιήσεις αποθέματος ενημερώθηκαν!", "🔔 Stock notifications updated!"],
    ["🔊 Ο ήχος ειδοποίησης παραγγελιών ενημερώθηκε!", "🔊 Order notification sound updated!"],
    ["⚠️ Αδυναμία φόρτωσης ρυθμίσεων από τη βάση.", "⚠️ Unable to load settings from the database."],
    ["❌ Αποτυχία αποθήκευσης. Έλεγξε ότι τρέχει το Backend.", "❌ Save failed. Check that the backend is running."],
    ["✔ Οι ρυθμίσεις αποθηκεύτηκαν στη βάση!", "✔ Settings saved to the database!"],
    ["✔ Το νέο είδος ρουχισμού προστέθηκε στην αποθήκη!", "✔ New clothing item added to inventory!"],
    ["Το ρούχο αφαιρέθηκε από τον κατάλογο.", "The product was removed from the catalog."],
    ["❌ Ο κωδικός πρέπει να έχει τουλάχιστον 6 χαρακτήρες.", "❌ The password must be at least 6 characters long."],
    ["❌ Οι κωδικοί δεν ταιριάζουν.", "❌ The passwords do not match."],
    ["🔒 Ο κωδικός πρόσβασης ενημερώθηκε επιτυχώς!", "🔒 Password updated successfully!"],
    ["↺ Έγινε επαναφορά στις αρχικές ρυθμίσεις!", "↺ Settings have been reset to defaults!"],
    ["Η παραγγελία", "Order"],
    ["Αδύνατη σύνδεση με την Αποθήκη", "Unable to connect to inventory"],
    ["Πίνακας ελέγχου", "Dashboard"],
    ["Διαχείριση παραγγελιών", "Order Management"],
    ["Αναφορές", "Reports"],
    ["Πωλήσεις", "Sales"],
    ["Ρυθμίσεις", "Settings"],
    ["Βοήθεια", "Get Help"],
    ["Άλλα", "Others"],
    ["Αποσύνδεση", "Log Out"],
    ["Καλώς ήρθατε!", "Welcome!"],
    ["Συνολικά έσοδα", "Total Revenue"],
    ["Σύνολο παραγγελιών", "Total Orders"],
    ["Μέση αξία παραγγελίας", "Average Order Value"],
    ["Επισκόπηση πωλήσεων · Τελευταίες 30 ημέρες", "Sales Overview · Last 30 days"],
    ["Πρόσφατη κατάσταση παραγγελιών", "Recent Order Status"],
    ["Πρόσφατη δραστηριότητα", "Recent Activity"],
    ["Πρόσφατες παραγγελίες", "Recent Orders"],
    ["Κέντρο μηνυμάτων", "Messaging Hub"],
    ["Προβολή όλων", "View All"],
    ["Αποστολή", "Send"],
    ["Βοήθεια - Ecomoda Commerce", "Get Help - Ecomoda Commerce"],
    ["Αναζήτηση", "Search"]
];

const ecomodaTranslations = {
    en: new Map(),
    el: new Map()
};

ecomodaLanguagePairs.forEach(([english, greek]) => {
    const englishHasGreek = /[\u0370-\u03ff]/.test(english);
    const greekHasGreek = /[\u0370-\u03ff]/.test(greek);
    if (englishHasGreek && !greekHasGreek) [english, greek] = [greek, english];
    else if (englishHasGreek && greekHasGreek) {
        const englishGreekLetters = (english.match(/[\u0370-\u03ff]/g) || []).length;
        const greekGreekLetters = (greek.match(/[\u0370-\u03ff]/g) || []).length;
        if (englishGreekLetters > greekGreekLetters) [english, greek] = [greek, english];
    }

    ecomodaTranslations.en.set(english, english);
    ecomodaTranslations.el.set(english, greek);
    ecomodaTranslations.en.set(greek, english);
    ecomodaTranslations.el.set(greek, greek);
});

const ecomodaTextState = new WeakMap();
const ecomodaAttributeState = new WeakMap();

function ecomodaTranslate(value, language) {
    const text = value.trim();
    const normalized = text.replace(/\s+/g, " ");
    const mapped = ecomodaTranslations[language].get(normalized);
    if (mapped !== undefined) return value.replace(text, mapped);

    const fragments = language === "en"
        ? [["Κατηγορία:", "Category:"], ["Προτεραιότητα:", "Priority:"], ["Κατάσταση:", "Status:"], ["Σύνολο:", "Total:"], ["Πελάτης:", "Customer:"], ["Ημερομηνία:", "Date:"], ["Μέγεθος:", "Size:"], ["Σε εξέλιξη", "In progress"], ["Ολοκληρωμένη", "Completed"], ["Ακυρωμένη", "Cancelled"], ["Πιστωτική Κάρτα", "Credit Card"], ["Αντικαταβολή", "Cash On Delivery"]]
        : [["Category:", "Κατηγορία:"], ["Priority:", "Προτεραιότητα:"], ["Status:", "Κατάσταση:"], ["Total:", "Σύνολο:"], ["Customer:", "Πελάτης:"], ["Date:", "Ημερομηνία:"], ["Size:", "Μέγεθος:"], ["In progress", "Σε εξέλιξη"], ["Completed", "Ολοκληρωμένη"], ["Cancelled", "Ακυρωμένη"], ["Credit Card", "Πιστωτική Κάρτα"], ["Cash On Delivery", "Αντικαταβολή"]];
    let translated = value;
    fragments.forEach(([source, target]) => {
        translated = translated.replaceAll(source, target);
    });
    if (translated !== value) return translated;

    let match = text.match(/^Live \((\d+) πωλήσεις\)$/);
    if (match) return language === "en" ? `Live (${match[1]} sales)` : value;
    match = text.match(/^Live \((\d+) sales\)$/);
    if (match) return language === "el" ? `Live (${match[1]} πωλήσεις)` : value;

    match = text.match(/^(\d+) συναλλαγές σήμερα$/);
    if (match) return language === "en" ? `${match[1]} transactions today` : value;
    match = text.match(/^(\d+) transactions today$/);
    if (match) return language === "el" ? `${match[1]} συναλλαγές σήμερα` : value;

    match = text.match(/^(\d+) εγγεγραμμένοι πελάτες$/);
    if (match) return language === "en" ? `${match[1]} registered customers` : value;
    match = text.match(/^(\d+) registered customers$/);
    if (match) return language === "el" ? `${match[1]} εγγεγραμμένοι πελάτες` : value;

    match = text.match(/^(\d+) πωλήσεις$/);
    if (match) return language === "en" ? `${match[1]} sales` : value;

    match = text.match(/^(\d+)m ago$/);
    if (match) return language === "el" ? `πριν από ${match[1]} λεπτά` : value;
    match = text.match(/^(\d+)h ago$/);
    if (match) return language === "el" ? `πριν από ${match[1]} ώρα` : value;
    match = text.match(/^πριν από (\d+) λεπτά$/);
    if (match) return language === "en" ? `${match[1]}m ago` : value;
    match = text.match(/^πριν από (\d+) ώρα$/);
    if (match) return language === "en" ? `${match[1]}h ago` : value;

    match = text.match(/^Απομένουν μόλις (\d+) τεμ\.!$/);
    if (match) return language === "en" ? `Only ${match[1]} left!` : value;
    match = text.match(/^Only (\d+) left!$/);
    if (match) return language === "el" ? `Απομένουν μόλις ${match[1]} τεμ.!` : value;
    match = text.match(/^Σε απόθεμα \((\d+) τεμ\.\)$/);
    if (match) return language === "en" ? `In stock (${match[1]} pcs)` : value;
    match = text.match(/^In stock \((\d+) pcs\)$/);
    if (match) return language === "el" ? `Σε απόθεμα (${match[1]} τεμ.)` : value;
    match = text.match(/^Γράφημα Πωλήσεων \((.*)\)$/);
    if (match && language === "en") {
        return `Sales Chart (${ecomodaTranslate(match[1], "en")})`;
    }
    match = text.match(/^Sales Chart \((.*)\)$/);
    if (match) return language === "el"
        ? `Γράφημα Πωλήσεων (${ecomodaTranslate(match[1], "el")})`
        : value;
    match = text.match(/^Παραγγελία: (.*)\nΠελάτης: (.*)\nΗμερομηνία: (.*)\nΚατάσταση: (.*)\nΣύνολο: (.*)$/);
    if (match && language === "en") {
        return `Order: ${match[1]}\nCustomer: ${match[2]}\nDate: ${match[3]}\nStatus: ${ecomodaTranslate(match[4], "en")}\nTotal: ${match[5]}`;
    }
    match = text.match(/^(.*) πληκτρολογεί\.\.\.$/);
    if (match && language === "en") return `${match[1]} is typing...`;
    match = text.match(/^(.*) is typing\.\.\.$/);
    if (match && language === "el") return `${match[1]} πληκτρολογεί...`;

    return value;
}

document.addEventListener("DOMContentLoaded", () => {
    const language = localStorage.getItem("ecomoda_language") || "en";
    let currentLanguage = language === "el" ? "el" : "en";
    const translatableAttributes = ["placeholder", "aria-label", "title", "alt"];

    function translateTextNode(node) {
        const current = node.nodeValue;
        const previous = ecomodaTextState.get(node);
        const base = previous && (current === previous.en || current === previous.el)
            ? previous.base
            : current;
        const english = ecomodaTranslate(base, "en");
        const greek = ecomodaTranslate(base, "el");
        const translated = currentLanguage === "el" ? greek : english;

        ecomodaTextState.set(node, { base, en: english, el: greek });
        if (translated !== current) node.nodeValue = translated;
    }

    function translateAttribute(element, attribute) {
        const current = element.getAttribute(attribute);
        if (current === null) return;

        let state = ecomodaAttributeState.get(element);
        if (!state) {
            state = new Map();
            ecomodaAttributeState.set(element, state);
        }

        const previous = state.get(attribute);
        const base = previous && (current === previous.en || current === previous.el)
            ? previous.base
            : current;
        const english = ecomodaTranslate(base, "en");
        const greek = ecomodaTranslate(base, "el");
        const translated = currentLanguage === "el" ? greek : english;

        state.set(attribute, { base, en: english, el: greek });
        if (translated !== current) element.setAttribute(attribute, translated);
    }

    function translateSubtree(root) {
        if (root.nodeType === Node.TEXT_NODE) {
            translateTextNode(root);
            return;
        }
        if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;

        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (node.parentElement?.closest("script, style, noscript")) continue;
            translateTextNode(node);
        }

        if (root.nodeType === Node.ELEMENT_NODE) {
            translatableAttributes.forEach(attribute => translateAttribute(root, attribute));
        }
        root.querySelectorAll?.("*").forEach(element => {
            translatableAttributes.forEach(attribute => translateAttribute(element, attribute));
        });
    }

    function updateLanguageToggle() {
        const nextLanguage = currentLanguage === "el" ? "en" : "el";
        const label = nextLanguage === "el" ? "Switch to Greek" : "Switch to English";
        languageToggle.setAttribute("aria-label", label);
        languageToggle.setAttribute("title", label);
        languageToggle.setAttribute("aria-pressed", String(currentLanguage === "el"));
        languageToggle.querySelector(".language-flag").textContent = nextLanguage === "el" ? "🇬🇷" : "🇬🇧";
    }

    function setLanguage(nextLanguage) {
        currentLanguage = nextLanguage;
        localStorage.setItem("ecomoda_language", currentLanguage);
        document.documentElement.lang = currentLanguage;
        translateSubtree(document.head);
        translateSubtree(document.body);
        updateLanguageToggle();
    }

    window.ecomodaTranslateText = (value, language = currentLanguage) =>
        ecomodaTranslate(String(value), language);

    const languageControls = document.createElement("div");
    languageControls.className = "language-controls";
    const languageToggle = document.createElement("button");
    languageToggle.type = "button";
    languageToggle.className = "language-toggle";
    languageToggle.setAttribute("aria-pressed", "false");
    languageToggle.innerHTML = '<span class="language-flag" aria-hidden="true"></span>';
    languageToggle.addEventListener("click", () => {
        const flagIcon = languageToggle.querySelector(".language-flag");
        flagIcon.classList.remove("is-changing");
        void flagIcon.offsetWidth;
        flagIcon.classList.add("is-changing");
        setTimeout(() => flagIcon.classList.remove("is-changing"), 550);
        setLanguage(currentLanguage === "el" ? "en" : "el");
    });
    languageControls.appendChild(languageToggle);
    document.querySelector(".topbar")?.appendChild(languageControls);

    document.documentElement.lang = currentLanguage;
    translateSubtree(document.head);
    translateSubtree(document.body);
    updateLanguageToggle();

    const nativeAlert = window.alert.bind(window);
    const nativeConfirm = window.confirm.bind(window);
    window.alert = message => nativeAlert(ecomodaTranslate(String(message), currentLanguage));
    window.confirm = message => nativeConfirm(ecomodaTranslate(String(message), currentLanguage));

    const observer = new MutationObserver(records => {
        records.forEach(record => {
            if (record.type === "characterData") {
                translateTextNode(record.target);
                return;
            }
            if (record.type === "attributes") {
                translateAttribute(record.target, record.attributeName);
                return;
            }
            record.addedNodes.forEach(translateSubtree);
        });
    });

    observer.observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: translatableAttributes
    });
});
