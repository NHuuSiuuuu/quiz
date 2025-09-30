import { useContext } from "react";
import { LoginContext } from "../component/User/LoginProvider";
import { Link, Outlet } from "react-router-dom";
function History() {
    const {listResult} = useContext(LoginContext)
    console.log(listResult)
    return ( 
        <>
        <>
        <table>
            <tbody>
                <tr>
                    <th>STT</th>
                    <th>Tên chủ đề đã làm</th>
                </tr>
                {listResult.map((ls,idx)=>(
                <tr key={idx}>
                    <td>{idx+1}</td>
                    <td>{ls.name}</td>
                    <td>
                        <Link to={`/history/`+ls.id}>Xem chi tiết</Link>
                    </td>
                </tr>

                ))}
            </tbody>
        </table>
        </>
        <Outlet/>
        </>
     );
}

export default History;