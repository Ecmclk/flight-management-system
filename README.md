## User Interface (UI)

The frontend of the Flight Management System is developed with **Vue.js**, providing a clean and interactive user experience.  

- Communicates with backend services (mainly through the **Flight Producer**) to retrieve and display flight data.  
- Instead of showing raw IDs, the UI receives **human-readable values** (e.g., IATA codes, airline names, aircraft registrations) thanks to Redis lookups performed by the backend.  

**Key Features:**  
- **Login, Logout, and Registration** functionality for secure access.  
- **Tokenization (JWT)** support for authenticated sessions.  
- **Flight list views** with key details (departure, arrival, airline, aircraft).  
- **Search and filtering options** (e.g., by airport, airline, date).  
- **Pagination** for efficient navigation through large flight datasets.  
- **Save Flight functionality** to add new flights into the system (manual entry or CSV upload).  
- **Detailed flight information pages** that combine live flight data with reference details.  
- **Dirt Check / Validation** features to ensure data integrity before saving.  

With Vue’s reactive components, the interface remains fast, responsive, and user-friendly, ensuring that aviation data is both accessible and easy to explore.  

