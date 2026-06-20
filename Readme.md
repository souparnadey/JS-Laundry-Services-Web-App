## (JS) Project: Laundry Services Web App

## Overview
We've designed and implemented a web application for a laundry service that allows users to explore services, add items to the cart and book them, and receive email confirmations. The application have a user-friendly interface with a navigation bar, hero section, service details, and a booking system. Additionally, the application sends an email to the user's email address providing the details of the order placed by the user using email.js when the user clicks on the "Book Now" button.

## Features
>> Navbar:
        -> Have a logo on the left side of the navigation bar.
        -> Includes navigation links for "Home", "Services", "About Us" and "Contact Us".
        -> The username is displaying on the right side of the navigation bar.
>> Hero Section:
        -> The hero section is divided into two divs - Left div and Right div.
                1. Left Div:
                        -> It displays a heading of the service.
                        -> Below that, there is a description about the service.
                        -> Just below that, there is a "Book a service today" button. On clicking that button it directly takes the user to the Booking Services Section.
                2. Right Div:
                        -> It displays a image of the Laundry.
>> Service Overview Section:
        -> This section displays the service achievements - 15+ laundry services, 240+ happy customers, 2+ years of experience.
>> Booking Services Section:
        -> The booking services section is divided into two divs - Left div and Right div.
                1. Left Div:
                        -> It Displays a section with the heading "Our Services".
                        -> Just below that, it shows a brief description about the services available and service booking.
                        -> Below that, it displays the names of the services along with their prices.
                        -> Besides that, it includes swap buttons - one is "Add Item" in green color and another is "Remove Item" in red colour which swaps like if anyone clicks the Add Item button then on the same place it automatically changes into remove item button.
                        -> At the bottom of this right section, it displays the information about adding items to the cart.
                2. Right Div:
                        -> It is divided into two containers - Left-Top and Booking Box.
                        -> Left-Top Container:
                                => It has a Heading "Added Items".
                                => Then has three Table-head (S.No, Service Name and Price).
                                => Then has a Cart Section which displays the items added by the user.
                                => Initially, that Cart Section shows "No Items Added" if it is empty.
                                => The Cart Section includes a dynamic list that gets updated when services are added from the Right Section.
                                => At last, it has a footer which contains the total amount to pay by the user after adding the desired services from the Right Section.
                                => Initially the Total Amount is set to 0 but it will be updated dynamically as services are added to the cart.
                        -> Booking Box:
                                => It has a Heading "Book Now".
                                => It has input field for taking the user's data which includes Full Name, Email ID and Phone Number for booking.
                                => At the bottom of the container, it has a "Book Now" button with hovering effect which helps the user to proceed and complete the booking after entering the user's details.
                                => If anyone tries to book and clicks the "Book Now" button without adding any items in the Cart Section then just below the "Book Now" button a warning message will show in red colour.
                                => If anyone tries to book and clicks the "Book Now" button with only adding items in the Cart Section but not filling up the booking details inputs then also just below the "Book Now" button a warning message will show in red colour.
                                => Finally after adding items in the Cart Section and filling up the booking details inputs then just below the "Book Now" button a success message will show in green colour.
                        -> Email Confirmation:
                                => Implemented email.js to send a confirmation email when the user clicks the "Book Now" button.
                                => After that, a success message “Thank you For Booking the Service We will get back to you soon!” will display below the "Book Now" button.
>> Quality Description Section:
        -> The Quality Description Section aims to communicate the unique selling points and distinguishing features of the laundry services offered.
        -> This div serves as a platform to highlight the qualities that set the service apart from competitors.
        -> The mentioned qualities includes - Premium Services, Quick Support, Hassle Free Delivery, and Affordable Prices.
        -> Users can quickly grasp the key attributes that make this service a preferred choice.
>> Newsletter Subscription Section:
        -> The Newsletter Subscription Section is designed to engage users and foster a continuous connection with the audience.
        -> By incorporating input fields for the user's full name and email, the section allows users to willingly subscribe to the service's newsletter.
        -> The "Subscribe" button acts as a call-to-action, inviting users to stay informed about the latest updates, promotions, and news related to the laundry service.
        -> This section is essential for building a community and keeping users actively involved with the brand.
>> Footer:
        -> The Footer serves as the concluding element of the web application, offering users essential links and additional ways to connect with the service.
        -> It typically includes - Logo, About Us, Important Links, Contact, Follow Us.
                => Logo: Reinforces brand identity and provides a visual anchor for users.
                => About Us: Navigates users to a page detailing the background, mission, and values of the laundry service.
                => Important Links: Provides quick access to crucial pages such as FAQs, Terms of Service, or any other pertinent information.
                => Contact: Allows users to easily reach out for inquiries, feedback, or support.
                => Follow Us: It includes the social media icons. Facilitate social engagement by providing links to the service's social media profiles, encouraging users to follow and stay connected.
        -> The Footer is strategically placed at the bottom of the webpage.
        -> It ensures users to have easy access to vital information and avenues for further interaction.
        -> It serves as a navigational aid and a means to enhance user experience even as they conclude their visit to the web application.

## Expected Outcome
The Laundry Services Web App provides users with an easy and interactive web app to explore laundry services, add desired services to a cart, and complete bookings efficiently. Users can view available services, manage their cart dynamically using Add Item and Remove Item buttons, and calculate the total amount automatically. The booking form validates user input and displays appropriate warning or success messages. Upon successful booking, a confirmation email is sent to the user's email address using email.js. The application also presents information about service quality, newsletter subscription, and contact details, ensuring a complete and user-friendly experience.

## How to Run
>> Download or open the project folder.
>> Open the index.html file in browser.

## Conclusion
This task a responsive Laundry Services Web App is implemented using HTML, CSS, JavaScript, and email.js. It offers a clean and user-friendly interface that allows users to browse services, add or remove items from the cart, and complete bookings easily. The dynamic cart management, form validation, booking confirmation messages, and email notification system enhance the overall user experience.