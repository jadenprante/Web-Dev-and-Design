# Week 9 Reflection: JavaScript Frameworks

## Introduction

For this assignment, I implemented my Video Game Library application using raw JavaScript, React, and Vue. All three versions use the same Express API and provide the ability to view, add, update, and delete games. The purpose of the assignment was to compare different JavaScript frameworks and understand how they help developers create interactive websites. While the applications have similar functionality, each approach handles data and updates the user interface differently.

## Raw JavaScript Experience

In the original Week 7/8 version, I used regular JavaScript to manage the form data and communicate with the API. I created an Observable class that stored the form's data and notified listeners when the data changed. This allowed different parts of the application to respond to updates without having to manually connect every change to the entire interface.

When a user selected a game, the form was updated with that game's information. When a game was added, updated, or deleted, the application made a request to the Express API and refreshed the game list. I used fetch to send requests and receive responses from the server.

The main advantage of raw JavaScript was that I could see exactly how everything worked. I had more control over the application and did not need to learn a framework before getting started. However, managing the form data and updating the interface required more manual work. The Observable pattern also took some time to understand because I had to keep track of listeners and make sure they were notified when the data changed.

## React Experience

React was different from raw JavaScript because it allowed me to organize the interface using components and JSX. JSX looks similar to HTML, but it allows JavaScript expressions to be included directly in the markup. This made it easier to combine the application logic with the user interface.

I used `useState` to manage the game list, the selected game, and messages displayed to the user. Instead of manually updating the HTML after an API operation, I updated the state. React then automatically rendered the interface again using the new data.

I also used `useEffect` to load the games when the application first opened. This helped keep the initial data-loading process separate from the rest of the component's logic.

One problem I encountered was that Bootstrap could not be imported because it had not been installed in the React project. Vite reported that it could not resolve the Bootstrap CSS file. I fixed this by installing Bootstrap with npm and restarting the development server. This helped me understand that frameworks and libraries must be installed in the correct project folder before they can be imported.

Overall, React made it easier to manage the interface because the application was based on state instead of manually changing HTML elements.

## Vue Experience

Vue provided another way to build the same application. Its template syntax was different from JSX because it used directives such as `v-for`, `v-model`, and `@click`. These directives made it clear what each part of the template was doing.

I used `ref()` to create reactive values for the game list, selected game, and messages. I used `v-model` to connect the form inputs to the selected game's data. This made form handling simpler because Vue automatically kept the input values connected to the data.

Vue also updated the interface automatically when reactive values changed. For example, when I loaded the game list from the API, the list appeared in the interface without needing to manually create or update HTML elements.

I found Vue's template syntax easy to follow because it was similar to regular HTML. The main challenge was learning the different directives and understanding how reactive references worked. Once I understood how `ref()` and `v-model` worked together, managing the form became much more straightforward.

## Styling

All three versions used Bootstrap to help create a consistent layout. Bootstrap provided ready-made classes for buttons, cards, forms, and spacing. This saved time compared to writing all of the styling from scratch.

I also used custom CSS to adjust the appearance of the application, including the background, cards, and game details. The general styling was similar between the versions, but each project had its own CSS file and imports.

The biggest difference was not the styling itself, but how the styles were included in each project. React and Vue both required Bootstrap to be installed through npm before importing its CSS. I found Bootstrap useful because it allowed me to focus more on the functionality of the application instead of spending too much time designing every element.

## Observable Pattern

The three implementations handled form data in different ways. In raw JavaScript, I used an Observable class and listeners to notify the application when data changed. This required more code, but it helped me understand how changes could be communicated between different parts of an application.

React used state and update functions. When I changed the selected game or updated the game list, I used the state setter functions to tell React that the data had changed. React then updated the interface.

Vue used reactive references and `v-model`. The form inputs were connected directly to the reactive data, which reduced the amount of code needed to handle input changes.

I found Vue's approach to form data the easiest to understand because `v-model` connected the form inputs and data together. React was also straightforward once I understood how state worked. The Observable pattern was more complicated, but it helped me understand the concepts that frameworks use to manage data changes.

## Final Thoughts

I preferred using Vue for this assignment because its template syntax was easy to read and its form handling required less code. The combination of `ref()` and `v-model` made it simple to keep the form and application data synchronized.

React was also a good experience because it introduced me to component-based development and state management. I liked how React automatically updated the interface when the state changed. However, I found Vue's syntax slightly easier to follow when working with forms and displaying lists.

Raw JavaScript gave me the best understanding of how the application worked behind the scenes. It required more manual work, but it helped me understand why frameworks are useful.

Overall, this assignment showed me that frameworks can make web development more organized and efficient. For a future project, I would choose Vue because I found it easier to work with, especially when managing forms and reactive data. I would still consider React for projects where its component structure and ecosystem would be useful. Both frameworks made it easier to build the same application compared to using only raw JavaScript.