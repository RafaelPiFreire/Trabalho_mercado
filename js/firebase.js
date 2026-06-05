const firebaseConfig = {
  apiKey: "AIzaSyBmu7FlyMjZifwZK7rjiAr_wRkqn6q4ywA",
  authDomain: "jqueryds-9ed94.firebaseapp.com",
  databaseURL: "https://mercadobom-1b42f-default-rtdb.firebaseio.com/",
  projectId: "jqueryds-9ed94",
  storageBucket: "jqueryds-9ed94.firebasestorage.app",
  messagingSenderId: "280069847474",
  appId: "1:280069847474:web:dbea127b66e42100440cab",
  measurementId: "G-E309V4NP7Q"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();