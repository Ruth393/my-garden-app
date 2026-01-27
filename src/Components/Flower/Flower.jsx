export default function Flower(props){
     const Clicker = () => {
    alert(`אני פרח מסוג ${props.name}`);
  };
    // var name=props.name
    // var color=props.color
    // var colorMainLeaf=props.colorMainLeaf
    const css={
        color: props.colorMainLeaf==null? 'green': props.colorMainLeaf,
        backgroundColor: props.color==null? 'red': props.color
    };
    // alert(props.name)
    return(
        <>
        <div style={css} onClick={Clicker}>{props.name==null? 'flower': props.name}</div>
        </>
    )
}