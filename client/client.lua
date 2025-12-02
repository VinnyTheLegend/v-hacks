RegisterCommand("vhacks", function(src, args)
    exports['v-hacks']:Keypad(function(success)
        if success then
            print("success")
		else
			print("fail")
		end
    end, args[1], args[2])
end)

RegisterCommand("vhacksreset", function(src, args)
    SendNUIMessage ({
        type = 'vhack-reset'
    })
    SetNuiFocus(false, false)
end)


RegisterNUICallback('reset', function(data, cb)
    SetNuiFocus(false, false)
    print(data.success)
    if data.success == "true" then
        Success:resolve(true)
    else
        Success:resolve(false)
    end
    Success = nil
end)


local function Keypad(cb, digits, time)
    Success = promise.new()
    SendNUIMessage ({
        type = 'vhack-start',
        digits = digits,
        time = time
    })
    SetNuiFocus(true, true)
    local result = Citizen.Await(Success)
    cb(result)
end

exports("Keypad", Keypad)