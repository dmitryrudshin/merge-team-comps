import { CombinationWithRelations } from "@/lib/types";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function CombinationCard({
  combination,
}: {
  combination: CombinationWithRelations;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Combination ID: {combination.id}</CardTitle>
        {/* <CardDescription>Card Description</CardDescription> */}
        {/* <CardAction>Card Action</CardAction> */}
      </CardHeader>
      <CardContent>
        {combination.troops?.map((troop) => {
          return troop.name;
        })}
      </CardContent>
      {/* <CardFooter>
        <p>Card Footer</p>
      </CardFooter> */}
    </Card>
  );
}
