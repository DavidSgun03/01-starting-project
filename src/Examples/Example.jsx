import './Examples.css'

export default function examples({image, title, description}){
    //props
return(
  <li>
    <img src={image} alt={image} />
    <h3>{title}</h3>
    <p>{description}</p>
  </li>
 );

}