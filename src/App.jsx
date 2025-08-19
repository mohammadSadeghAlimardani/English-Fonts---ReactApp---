import "./App.css";
import fonts from "./data";
import SingleFont from "./SingleFont";
const App = () => {
    return (
        <div className="app">
            <div className="app-center section-center">
                {fonts.map((font) => {
                    return <SingleFont {...font} key={font.id} />;
                })}
            </div>
        </div>
    );
};

export default App;
