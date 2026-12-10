function Welcome(){
    return <h4 className="text-center">Welcome...</h4>
}
function WithMessage(Component){
    return function NewComponent(){
        return (
            <div>
                <h3 className="text-red-500 text-center">Helloo Shaafy</h3>
                <Component />
            </div>
        );
    };
}
const EnhancedWelcome = WithMessage(Welcome);
export default EnhancedWelcome;