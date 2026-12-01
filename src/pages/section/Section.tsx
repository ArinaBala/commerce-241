import { useParams } from "react-router-dom";

export default function Section(){
    const {slug} = useParams();

    return <>
    {slug}
    </>;
}