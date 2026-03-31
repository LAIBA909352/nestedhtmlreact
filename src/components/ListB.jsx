import ListB2 from "./ListB2";
import ListB3 from "./ListB3";

export default function ListB (){
 return(
 <>
    <ul>
        <li>B</li>
        <ol>
            <li>B1</li>
            <li>B2</li>

            <ListB2/>
            <li>B3</li>

            <ListB3/>
        </ol>
    </ul>
 </>
 );
}