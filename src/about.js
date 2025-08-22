const homePage = (function (){
    const content = document.getElementById('content')
    const restaurantName = document.createElement('h1')
    const reviewBlock = document.createElement('div')
    const review = document.createElement('q')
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
    restaurantName.textContent = 'La Casa de Toño'
    review.textContent='La comida de mi casa es la mas chingona la neta'
    reviewer.textContent='Antonio'
    hours.textContent='Horario de servicio'
    schedule.textContent='De 12 a 12, 24/7, 365'
    directionTitle.textContent='Direccion'
    direction.textContent='Canal Río Churubusco 1635, CEDA, Iztapalapa, 09040 Ciudad de México, CDMX'
    const display = () => {
        content.appendChild(restaurantName)
        content.appendChild(reviewBlock)
        content.appendChild(hourBlock)
        content.appendChild(directionBlock)
    }
    return {display}
})()

export {homePage}
