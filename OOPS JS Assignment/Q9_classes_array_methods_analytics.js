
class FitnessAnalytics {
    constructor(workoutData) {
        if (!workoutData || workoutData.length === 0) {
            throw new Error("Workout dataset cannot be empty!");
        }

        this.workoutData = workoutData;
    }

    // 1. Get active users using filter()
    getActiveUsers() {
        return this.workoutData.filter((user) => {
            return user.steps > 7000;
        });
    }

    // 2. Calculate average calories using reduce()
    getAverageCalories() {
        const totalCalories = this.workoutData.reduce((total, user) => {
            return total + user.calories;
        }, 0);

        return totalCalories / this.workoutData.length;
    }

    // 3. Generate user summary using map()
    getUserSummary() {
        return this.workoutData.map((user) => {
            return user.user + " walked " +
                user.steps + " steps and burned " +
                user.calories + " calories.";
        });
    }
}

// Workout data
const workoutData = [
    { user: "A", steps: 8000, calories: 300 },
    { user: "B", steps: 12000, calories: 500 },
    { user: "C", steps: 4000, calories: 200 }
];

try {
    const analytics = new FitnessAnalytics(workoutData);

    console.log("Active Users:");
    console.table(analytics.getActiveUsers());

    console.log(
        "Average Calories:",
        analytics.getAverageCalories()
    );

    console.log("User Summary:");

    analytics.getUserSummary().forEach((summary) => {
        console.log(summary);
    });

} catch (error) {
    console.log("Analytics Error:", error.message);
}
