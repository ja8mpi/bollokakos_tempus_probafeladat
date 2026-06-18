# Bollók Ákos Dániel - Tempus Közalapítvány Próbafeladat

## [Github Repo](https://github.com/ja8mpi/bollokakos_tempus_probafeladat)

## Used technologies
- React.js
- TypeScript
- Tailwind CSS
- React Hook Form
- Zod

## AI usage

- I used gemini for implementing the hide/show feature with the icon in the password input field and the red asterisk besides the input labels.
- I used gemini to create the validation schema for the input fields.
- I also used it to debug problems along the way, some prompts from me:

  - my firstname input overflows horizontally, can you help my find the reason?  <div className={"flex flex-row mx-auto border-2 w-[65%] my-8 rounded-lg"}> <form className={"w-1/2 p-10"}> <section className={"py-8"}>
  - I am making a visual separator which has a text in the middle and two horizontal rows left and right to it, how should I do that? is there a default way?
  - when I apply col-reverse view on mobile, why may I get my logo container chopped in half? 

## Notes
- The provided UI wouldn't fit on a mobile screen so I took the freedom to rearrange the layout for smaller devices.
- I added v1.0 tag to the first version of the implemented requirements. After implementing it I refactored the code and added validation to it