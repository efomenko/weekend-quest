import { ItineraryPreview } from "./ItineraryPreview";
import { TripSetupForm } from "./TripSetupForm";
import { useSofiaPlanner } from "./use-sofia-planner";

export function SofiaPlanner() {
  const planner = useSofiaPlanner();

  function changeScreen(showScreen: () => void) {
    showScreen();
    window.scrollTo(0, 0);
  }

  if (planner.screen === "preview") {
    return (
      <ItineraryPreview
        trip={planner.trip}
        orderedPlaces={planner.orderedPlaces}
        getSelectedRoute={planner.getSelectedRoute}
        onEditSetup={() => changeScreen(planner.showSetup)}
      />
    );
  }

  return (
    <TripSetupForm
      trip={planner.trip}
      updateTrip={planner.updateTrip}
      updateChildAge={planner.updateChildAge}
      onContinue={() => changeScreen(planner.showPreview)}
    />
  );
}
