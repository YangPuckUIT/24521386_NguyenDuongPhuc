import test from "node:test";
import assert from "node:assert/strict";

import { reelReducer, initialState } from "../src/reducers/reelReducer.js";

const reels = [
  {
    _id: "reel-01",
    player: "Himass",
    stage: "Stage A",
    endorsements: 0,
  },
  {
    _id: "reel-02",
    player: "TanVuu",
    stage: "Stage B",
    endorsements: 5,
  },
];

test("FETCH_START enables loading", () => {
  const state = reelReducer(initialState, {
    type: "FETCH_START",
  });

  assert.equal(state.loading, true);
  assert.equal(state.error, null);
});

test("FETCH_SUCCESS stores reels", () => {
  const state = reelReducer(initialState, {
    type: "FETCH_SUCCESS",
    payload: reels,
  });

  assert.deepEqual(state.reels, reels);
  assert.equal(state.loading, false);
});

test("FETCH_ERROR stores error message", () => {
  const state = reelReducer(initialState, {
    type: "FETCH_ERROR",
    payload: "Network error",
  });

  assert.equal(state.loading, false);
  assert.equal(state.error, "Network error");
});

test("SET_PLAYER_FILTER updates player", () => {
  const state = reelReducer(initialState, {
    type: "SET_PLAYER_FILTER",
    payload: "Himass",
  });

  assert.equal(state.playerFilter, "Himass");
});

test("SET_STAGE_FILTER updates stage", () => {
  const state = reelReducer(initialState, {
    type: "SET_STAGE_FILTER",
    payload: "Stage A",
  });

  assert.equal(state.stageFilter, "Stage A");
});

test("RESET_FILTERS resets both filters", () => {
  const state = reelReducer(
    {
      ...initialState,
      playerFilter: "Himass",
      stageFilter: "Stage A",
    },
    {
      type: "RESET_FILTERS",
    },
  );

  assert.equal(state.playerFilter, "all");
  assert.equal(state.stageFilter, "all");
});

test("ENDORSE_SUCCESS updates endorsement count", () => {
  const state = reelReducer(
    {
      ...initialState,
      reels,
    },
    {
      type: "ENDORSE_SUCCESS",
      payload: {
        _id: "reel-01",
        endorsements: 1,
      },
    },
  );

  assert.equal(state.reels[0].endorsements, 1);
  assert.equal(state.reels[1].endorsements, 5);
  assert.ok(state.endorsedIds.includes("reel-01"));
});

test("ENDORSE_CONFLICT marks reel as signed", () => {
  const state = reelReducer(initialState, {
    type: "ENDORSE_CONFLICT",
    payload: "reel-01",
  });

  assert.ok(state.endorsedIds.includes("reel-01"));
});

test("Duplicate endorsement IDs are not added", () => {
  const state = reelReducer(
    {
      ...initialState,
      endorsedIds: ["reel-01"],
    },
    {
      type: "ENDORSE_CONFLICT",
      payload: "reel-01",
    },
  );

  assert.deepEqual(state.endorsedIds, ["reel-01"]);
});

test("Reducer does not mutate original state", () => {
  const originalState = {
    ...initialState,
    reels: structuredClone(reels),
  };

  const snapshot = structuredClone(originalState);

  reelReducer(originalState, {
    type: "ENDORSE_SUCCESS",
    payload: {
      _id: "reel-01",
      endorsements: 10,
    },
  });

  assert.deepEqual(originalState, snapshot);
});

test("Unknown action preserves state", () => {
  const state = reelReducer(initialState, {
    type: "UNKNOWN_ACTION",
  });

  assert.equal(state, initialState);
});
