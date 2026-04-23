import { getAllSignals, createSignal, getSignalById, deleteSignal, getSignalStatus } from "../services/signal.service.js";
import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-handler.js";

const getSignals = asyncHandler(async (req, res) => {
    const signals = await getAllSignals();

    return res
        .status(200)
        .json(new ApiResponse(200, signals, "Signals fetched successfully"))
});

const createSignalController = asyncHandler(async (req, res) => {
    const signal = await createSignal(req.body);

    return res
        .status(201)
        .json(new ApiResponse(201, signal, "Signal created successfully"));
});

const getSignalByIdController = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const signal = await getSignalById(id);

    return res
        .status(200)
        .json(new ApiResponse(200, signal, "Signal fetched successfully"));
});

const deleteSignalController = asyncHandler(async (req, res) => {
    const { id } = req.params;

    await deleteSignal(id);

    return res
        .status(200)
        .json(new ApiResponse(200, null, "Signal deleted successfully"));
});

const getSignalStatusController = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const data = await getSignalStatus(id);

    return res
        .status(200)
        .json(new ApiResponse(200, data, "Signal status fetched"));
});

export {
    getSignals,
    createSignalController,
    getSignalByIdController,
    deleteSignalController,
    getSignalStatusController
};