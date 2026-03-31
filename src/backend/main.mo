import AccessControl "authorization/access-control";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import OutCall "http-outcalls/outcall";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import List "mo:core/List";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  type QuizScore = Nat;
  type Topic = {
    #filters;
    #amplifiers;
    #modulation;
    #opAmps;
    #transistors;
    #rcCircuits;
  };
  type Badge = {
    #beginner;
    #expert;
    #learner;
  };

  type UserStats = {
    quizzesTaken : [(Topic, Nat)];
    averageScore : Nat;
    badges : [Badge];
  };

  type QuizQuestion = {
    question : Text;
    options : [Text];
    correctAnswerIndex : Nat;
  };

  type QuizResult = {
    topic : Topic;
    score : QuizScore;
  };

  public type UserProfile = {
    name : Text;
  };

  let quizBank = Map.empty<Topic, List.List<QuizQuestion>>();
  let userProgress = Map.empty<Principal, List.List<QuizResult>>();
  let userBadges = Map.empty<Principal, List.List<Badge>>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  func topicToText(topic : Topic) : Text {
    switch (topic) {
      case (#filters) { "filters" };
      case (#amplifiers) { "amplifiers" };
      case (#modulation) { "modulation" };
      case (#opAmps) { "opAmps" };
      case (#transistors) { "transistors" };
      case (#rcCircuits) { "rcCircuits" };
    };
  };

  func badgeToText(badge : Badge) : Text {
    switch (badge) {
      case (#beginner) { "beginner" };
      case (#expert) { "expert" };
      case (#learner) { "learner" };
    };
  };

  func updateUserStatsWithNewResults(user : Principal, newResults : [QuizResult]) : UserStats {
    let totalQuizzes = newResults.size();
    var totalScore = 0;
    let quizzesTaken = List.empty<(Topic, Nat)>();
    let updatedBadges = List.empty<Badge>();

    for (result in newResults.values()) {
      totalScore += result.score;
      quizzesTaken.add((result.topic, result.score));

      let badge = if (result.score >= 80) {
        #expert;
      } else if (result.score >= 60) {
        #learner;
      } else {
        #beginner;
      };

      updatedBadges.add(badge);
    };

    let quizzesTakenArray = quizzesTaken.toArray().map(func(entry) { (entry.0, entry.1) });

    let averageScore = if (totalQuizzes > 0) { totalScore / totalQuizzes } else {
      0;
    };

    let userBadgesArray = updatedBadges.toArray();

    { quizzesTaken = quizzesTakenArray; averageScore; badges = userBadgesArray };
  };

  func getUserProgressSafe(user : Principal) : List.List<QuizResult> {
    switch (userProgress.get(user)) {
      case (null) { List.empty<QuizResult>() };
      case (?quizzes) { quizzes };
    };
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type PersistedAuthenticatedActorState = {
    principal : Principal;
    userSpecificData : {
      quizzesTaken : [(Topic, Nat)];
      averageScore : Nat;
      badges : [Badge];
    };
  };

  public type Queries = {
    userProgressQuery : {
      principal : Principal;
      topic : Topic;
    };
    quizSubmission : {
      principal : Principal;
      topic : Topic;
      score : Nat;
    };
  };

  public type DoubtRequest = {
    doubtText : Text;
    requestedBy : Principal;
  };

  public type DoubtResponse = Text;

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Quiz Submission - Only authenticated users can submit
  public shared ({ caller }) func submitQuiz(topic : Topic, score : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can submit quizzes");
    };

    let newQuizResult : QuizResult = {
      topic;
      score;
    };

    let quizzes = getUserProgressSafe(caller);
    quizzes.add(newQuizResult);

    userProgress.add(caller, quizzes);
    let updatedStats = updateUserStatsWithNewResults(caller, quizzes.toArray());
  };

  // Get User Stats - Users can only view their own stats, admins can view any
  public query ({ caller }) func getUserStats(user : Principal) : async UserStats {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own stats");
    };

    switch (userProgress.get(user)) {
      case (null) { 
        // Return empty stats for users with no progress
        {
          quizzesTaken = [];
          averageScore = 0;
          badges = [];
        };
      };
      case (?quizzes) {
        updateUserStatsWithNewResults(user, quizzes.toArray());
      };
    };
  };

  // Get User Scores - Users can only view their own scores, admins can view any
  public query ({ caller }) func getUserScores(user : Principal, topic : Topic) : async [Nat] {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only users can view your own scores");
    };

    switch (userProgress.get(user)) {
      case (null) { [] };
      case (?quizzes) {
        quizzes.toArray().filter(
          func(result) { result.topic == topic }
        ).map(func(result) { result.score });
      };
    };
  };

  // Transform function for HTTP outcalls - system callback, no auth needed
  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Solve Doubt - Only authenticated users can ask doubts
  public shared ({ caller }) func solveDoubt(doubtText : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can ask doubts");
    };

    let url = "https://ece-api.realize.to/solve_doubt?doubtText=" # doubtText;
    let response : Text = await OutCall.httpGetRequest(url, [], transform);
    response;
  };
};
