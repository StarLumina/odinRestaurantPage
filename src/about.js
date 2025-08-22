const aboutPage = (function (){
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
    restaurantName.textContent = 'FAQ'
    review.textContent='Cual es la receta del pozole?'
    reviewer.textContent='Si te digo eso tendria que eliminarte'
    hours.textContent='De quien es la casa?'
    schedule.textContent='De Toño'
    directionTitle.textContent='Es cierto lo de los bolsillos de los meseros?'
    direction.textContent='Sin comentarios'
    const display = () => {
        content.appendChild(restaurantName)
        content.appendChild(reviewBlock)
        content.appendChild(hourBlock)
        content.appendChild(directionBlock)
    }
    return {display}
})()

export {aboutPage}
