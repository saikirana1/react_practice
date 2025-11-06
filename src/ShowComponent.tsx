import { Card, CardContent, CardHeader } from "./components/ui/card";

function ShowComponent() {
  return (
    <div className="flex flex-row gap-4 p-4">
      <div className="w-1/5">
        <Card>
          <CardHeader>
            <h2 className="text-lg font-medium">Show Component 20</h2>
          </CardHeader>
          <CardContent>
            <p>This is the Show Component content20.</p>
          </CardContent>
        </Card>
      </div>
      <div className="w-4/5">
        <Card>
          <CardHeader>
            <h2 className="text-lg font-medium">Show Component 80</h2>
          </CardHeader>
          <CardContent>
            <p>This is the Show Component content.80</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default ShowComponent;
