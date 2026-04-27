import './TabButton.css';

export default function TabButton({children, onSelect, isSelected}){
    function handleClick(){
        console.log('Tab Button return');
    }
    //closure
    return(
        <li>
            <button className = {isSelected ? 'active' : ''} onClick={onSelect}>{children}</button>
        </li>
    )
}