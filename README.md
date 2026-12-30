# Student Directory Viewer

## About the Project

This project is part of our IT 313 – Mobile Programming Laboratory 6 activity. It is a simple Student Directory Viewer made using React Native and Expo.

The purpose of this activity is to practice using React Native core components by creating an application where users can view a list of students, search for a specific student, and flag students who need academic advising.

## Features

- **Student List** – Displays five students with their profile pictures, names, and year levels.
- **Search Function** – Allows users to search for students by name.
- **Flag for Advising** – Users can flag or unflag a student by pressing the button. The button changes color depending on its status.
- **Scrollable List** – Allows users to scroll through the student directory.

## Component Structure

The project uses two main components:

### StudentCard

This component displays each student's information, including their profile picture, name, and year level. It also contains the Flag for Advising button, which changes its appearance when pressed.

### StudentDirectory

This is the main component that manages the list of students and their flagged status using `useState`. It also handles the search function using `TextInput` and displays the student cards inside a `ScrollView`.

## React Native Components Used

- **View** – Used to organize and arrange the elements on the screen.
- **Text** – Used to display student names, year levels, and button labels.
- **Image** – Used to display the students' profile pictures.
- **ScrollView** – Allows the student list to be scrollable.
- **TextInput** – Used as the search box for finding students.
- **Pressable** – Used for the Flag for Advising button and its touch interaction.

## How to Run the Application

1. Open the project folder in VS Code.
2. Open the terminal.
3. Run npx expo start.
4. Scan the QR code using Expo Go or open the application in an Android emulator.
