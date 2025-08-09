import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold mb-4">ChurnPredict Tool</h1>
        <p className="text-xl text-muted-foreground mb-8">Navigation for testing:</p>
        <div className="space-x-4">
          <button 
            onClick={() => navigate('/login')} 
            className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90"
          >
            Login Screen
          </button>
          <button 
            onClick={() => navigate('/connect')} 
            className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90"
          >
            Connect Screen
          </button>
          <button 
            onClick={() => navigate('/dashboard')} 
            className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90"
          >
            Dashboard Screen
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;
