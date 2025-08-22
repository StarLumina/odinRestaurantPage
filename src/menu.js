const menuPage = (function (){
    const content = document.getElementById('content')
    const restaurantName = document.createElement('h1')
    const reviewBlock = document.createElement('div')
    const review = document.createElement('h3')
    const reviewer = document.createElement('p')
    reviewBlock.appendChild(review)
    reviewBlock.appendChild(reviewer)
    const hourBlock = document.createElement('div')
    const hours = document.createElement('h3')
    const schedule = document.createElement('p')
    hourBlock.appendChild(hours)
    hourBlock.appendChild(schedule)
    const directionBlock = document.createElement('div')
    const directionTitle = document.createElement('h3')
    const direction = document.createElement('p')
    directionBlock.appendChild(directionTitle)
    directionBlock.appendChild(direction)
    restaurantName.textContent = 'Menu'
    review.textContent='Pozolazo, la estrella de la casa'
    reviewer.textContent='112$'
    hours.textContent='Agua de Horchata'
    schedule.textContent='24$'
    directionTitle.textContent='Flan de la Casa'
    direction.textContent='35$'
    const display = () => {
        content.appendChild(restaurantName)
        content.appendChild(reviewBlock)
        content.appendChild(hourBlock)
        content.appendChild(directionBlock)
    }
    return {display}
})()

export {menuPage}
