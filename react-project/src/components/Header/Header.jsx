import reactImg from '../../assets/react-core-concepts.png'
import './Header.css'

const reactDescription = ['Fundamental', 'Crucial', 'Core']


function genRandomDescription(count) {
  return Math.floor(Math.random() * (count+1))
}

export default function Header() {
     const description = reactDescription[genRandomDescription(reactDescription.length-1)];
  return (
     <header>
        <img src={reactImg} alt="Stylized atom" />
        <h1>React Essentials</h1>
        <p>
          {description} React concepts you will need for almost any app you are
          going to build!
        </p>
      </header>
 
  )
}