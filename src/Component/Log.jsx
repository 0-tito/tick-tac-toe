export default function Log({turns}) {
    // function checkLog() {
    //     let logs = []
    //     for(const turn of turns) {
    //         const { square, player } = turn;
    //         const { row, col } = square;
    //        logs.push((
    //         <li key={`${row}${col}`}>
    //             {player} selected {row},{col}
    //         </li>
    //        ))
    //      }
    //      console.log(logs)
    //      return logs
    // }

    

    return (
        <ol id="log">
          {turns.map(turn => <li key={`${turn.square.row}${turn.square.col}`}>
            {turn.player} selected {turn.square.row}, {turn.square.col}</li>)}
        </ol>
    )
}