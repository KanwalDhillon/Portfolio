'use strict';
window.portfolioProjects = [
  {
    id: 'campus-store', title: 'Campus Store', number: '01', type: 'web', course: 'COMP 351 · Web Application Development',
    subtitle: 'A university web application, viewed through the lens of a customer shopping journey.',
    context: 'University project · Spring 2026', tools: 'Spring Boot · Thymeleaf · MySQL (course requirements)',
    role: 'University project work. My exact individual contribution still needs to be added.',
    problem: 'The course brief asks for a store application where customers can browse products, place multi-item orders, and view their order history. Administrators need to manage products, categories, and order statuses. The interface has to make these different tasks understandable.',
    problemLabel: 'FROM THE COURSE BRIEF',
    roleNote: 'The available screenshot confirms a customer home screen. It does not establish who designed each screen or prove every required workflow was completed.',
    decisions: [
      { title: 'Two clear starting points', text: 'The home screen presents “Browse Catalog” and “My Orders” as separate actions. These match the customer tasks of shopping and returning to previous orders.', prompt: 'Add why you chose these actions and which one you wanted people to notice first.' },
      { title: 'A consistent visual treatment', text: 'A pink header, a spacious welcome panel, rounded buttons, and a distinct filled catalog button are visible in the original screen.', prompt: 'Add your reasoning for the colour, spacing, and button hierarchy. Describe what you would improve now.' }
    ],
    processLabel: 'BRIEF & AVAILABLE EVIDENCE',
    process: [
      {title:'Define the customer and admin tasks', text:'The assignment brief separates customer shopping tasks from administrator management tasks. This provides the starting structure for the interface.'},
      {title:'Connect requirements to the screen', text:'The original customer home screen gives direct access to the catalog and order history. This is the part of the interface currently available to show.'},
      {title:'Add my actual design process', text:'Wireframes, iteration history, personal design decisions, and testing observations still need to be documented. The prompts below help me write this from what I actually did.'}
    ],
    image:'assets/campus-store.png', imageAlt:'Original Campus Store home screen showing Browse Catalog, My Orders, and the customer role.',
    imageCaption:'Original uploaded screen · Customer home page. Browser chrome and the example account are retained from the source.',
    observations:[
      {label:'Starting actions',text:'“Browse Catalog” is a filled button; “My Orders” is outlined. This creates a visible difference between starting to shop and reviewing previous purchases.'},
      {label:'Page hierarchy',text:'The large welcome heading sits above a short description and the two actions. The current description foregrounds technical details; a future iteration could explain what a customer can do here.'},
      {label:'Role & account',text:'The screen shows a CUSTOMER role badge, an example account, and a logout action. These indicate the current session context. Their usability has not been measured.'}
    ],
    outcome:'The available artifact is an original customer home screen for the Campus Store application. It shows the visual style and two main customer entry points. The course brief describes the wider store workflows, but those requirements are not treated here as verified results.',
    limitation:'User research, usability results, grades, and measurable improvements have not been supplied for this study.',
    next:'A useful next step is to document my role, add catalog and order screens, and test whether someone can find a product and locate an order without guidance. This is a proposed next step.',
    sources:'Campus Store course brief (Pasted text(6).txt) and original customer home screenshot (image(25).png). Interface observations describe what is visible; they do not claim the original designer’s intent.',
    prompts:{role:'Which parts did you personally create? Name your screens, code, or team responsibilities.',decisions:'Choose one interface decision you made. What did you change, and why?',process:'What did you actually do first, next, and last? Mention any sketches, feedback, or iterations you have.',outcome:'What worked in your final submission? Describe evidence you can show. If you did not test with users, say so.',reflection:'What would you improve now? What did this project teach you about web or interface design?'}
  },
  {
    id:'airline-reservation', title:'Airline Reservation', number:'02', type:'app', course:'COMP 371 · Object Oriented Modelling & Design',
    subtitle:'A team project connecting booking rules, system design, and a Java desktop interface.',
    context:'University team project · April 2026', tools:'Java Swing · File system',
    role:'Operation contracts, GRASP patterns, Design Class Diagram, and a contribution to Java implementation, as documented in the team report.',
    problem:'The team’s project report describes an airline reservation system serving administrators and passengers. Passengers need to find flights, book tickets, confirm reservations, and cancel bookings under ticket-specific rules. Administrators manage planes and flights.',
    problemLabel:'FROM THE TEAM REPORT',
    roleNote:'My documented work focused on system design and Java implementation. The report does not identify me as the sole designer of the interface.',
    decisions:[
      {title:'Define what each action changes',text:'My documented operation-contract work specifies the conditions for booking and confirming a reservation and the system state after each action. The booking contract covers ticket creation, price, seat availability, and an unconfirmed reservation.',prompt:'Add how you connected these rules to the screen or handled an edge case in your implementation.'},
      {title:'Group related interface tasks',text:'The passenger screen groups flight search, booking, reservation actions, and output into separate areas. These visible groups correspond to different parts of the booking workflow.',prompt:'Add your personal involvement in this layout, if any, and what you would change to make the next step clearer.'}
    ],
    processLabel:'DOCUMENTED TEAM PROCESS',
    process:[
      {title:'Model the booking workflow',text:'The team report includes written use cases for booking, confirmation, and cancellation, along with a domain model and interaction diagrams.'},
      {title:'Specify system responsibilities',text:'My documented contribution includes operation contracts, GRASP patterns, and the Design Class Diagram. These connect the workflow to the classes responsible for each action.'},
      {title:'Connect design to implementation',text:'The report records my contribution to Java implementation. The original Java Swing screenshot shows a passenger view with search, booking, reservation controls, and a validation message.'}
    ],
    image:'assets/airline-reservation.png',imageAlt:'Original Java Swing Airline Reservation screen with search, booking, reservation actions, and passenger output.',
    imageCaption:'Original uploaded screen · Passenger view with sample booking data and a required-fields validation message.',
    observations:[
      {label:'Search & booking',text:'Flight search and ticket booking have separate headings. Search uses origin, destination, and departure date; booking includes passenger information, a flight selector, and a ticket type selector.'},
      {label:'Reservation actions',text:'Confirm, cancel, and view reservations are grouped together. Confirmation and cancellation use a reservation ID, so identifying an existing booking is part of this workflow.'},
      {label:'Feedback & improvements',text:'The output area shows “Please fill in all booking fields.” Some form content appears clipped in the screenshot. Both are useful points for a future review of validation placement, resizing, and readability; no redesign or usability test is claimed.'}
    ],
    outcome:'The available artifacts include a team system-design report and an original Java Swing application screenshot. Together they show the connection between documented booking rules and interface controls, including a validation message. The screenshot alone does not verify every booking or cancellation path.',
    limitation:'No user-testing results or measured usability improvements are included in the available material.',
    next:'A useful next step is to walk through one booking with a new user, observe where the sequence becomes unclear, and check whether form labels and actions remain visible when the window is resized. This is a proposed next step.',
    sources:'COMP 371 team project report (Pasted text(8).txt) and original application screenshot (image(59).png). The report explicitly records Kanwalpreet’s system-design and Java contribution. Screen observations are separate from personal authorship claims.',
    prompts:{role:'Which Java classes or screens did you work on? Add details beyond the contribution recorded in the report.',decisions:'Describe a rule or interface decision you personally implemented and the reason behind it.',process:'How did you move from the contracts and class diagram into Java? Describe a specific example.',outcome:'Which actions did you verify in the working app? Add actual test results, without guessing.',reflection:'What did you learn about connecting system rules to a clear interface? What would you improve next?'}
  }
];
