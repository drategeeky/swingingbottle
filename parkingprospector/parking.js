(() => {
  // =========================================================================
  // Configuration
  // =========================================================================
  const DEFAULT_API_BASE = "https://dratesammy--parking-prospector-api.us-east.modal.run";
  const urlParams = new URLSearchParams(window.location.search);
  const API_BASE = (urlParams.get("api") || DEFAULT_API_BASE).replace(/\/+$/, "");

  const MAX_ZONE_AREA_M2 = 1_000_000;
  const MIN_ZONE_AREA_M2 = 100;

  // Puy-de-Dôme (63) communes near Clermont-Ferrand with verified Loi Huwart car parks (1-click full commune selection)
  const PRESETS = {
    // Ménétrol (63) — full commune (917.9 ha)
    menetrol: {
      center: [45.8633, 3.1336],
      polygon: [[45.869902, 3.156761], [45.868645, 3.157003], [45.863671, 3.157998], [45.86085, 3.158575], [45.860233, 3.158675], [45.85891, 3.158949], [45.858369, 3.159043], [45.858231, 3.158811], [45.858529, 3.157906], [45.858659, 3.157367], [45.858952, 3.156488], [45.856336, 3.155685], [45.855786, 3.155683], [45.854447, 3.155618], [45.850017, 3.155215], [45.849715, 3.15529], [45.849537, 3.154923], [45.849285, 3.154314], [45.849203, 3.154034], [45.849097, 3.153776], [45.849025, 3.15339], [45.84899, 3.153026], [45.848945, 3.152212], [45.84894, 3.151782], [45.84898, 3.150173], [45.848954, 3.149762], [45.848688, 3.146087], [45.848671, 3.14575], [45.848625, 3.145407], [45.848385, 3.144406], [45.848097, 3.143154], [45.848057, 3.142748], [45.848103, 3.142179], [45.848475, 3.140171], [45.84851, 3.139904], [45.848493, 3.139657], [45.848307, 3.138704], [45.848462, 3.138318], [45.848736, 3.137999], [45.84884, 3.137821], [45.848937, 3.137515], [45.84898, 3.137187], [45.848942, 3.136604], [45.849121, 3.136451], [45.849205, 3.136089], [45.849416, 3.135911], [45.849608, 3.134608], [45.849658, 3.133853], [45.849701, 3.133435], [45.849724, 3.133011], [45.849756, 3.132834], [45.849835, 3.132072], [45.849891, 3.131635], [45.84994, 3.131495], [45.849953, 3.1311], [45.850202, 3.129218], [45.850277, 3.128401], [45.850361, 3.126608], [45.850478, 3.124871], [45.850455, 3.124613], [45.850501, 3.124393], [45.850569, 3.12375], [45.850564, 3.122915], [45.850583, 3.122677], [45.850577, 3.121734], [45.850627, 3.121366], [45.850718, 3.121325], [45.850664, 3.12108], [45.85075, 3.120239], [45.850796, 3.119943], [45.85087, 3.119671], [45.85099, 3.118876], [45.851076, 3.11844], [45.851829, 3.116229], [45.852238, 3.115061], [45.852448, 3.114091], [45.852819, 3.114348], [45.852905, 3.114085], [45.854135, 3.113023], [45.854293, 3.112872], [45.854508, 3.112723], [45.855612, 3.111597], [45.857675, 3.110163], [45.858166, 3.109489], [45.860385, 3.108237], [45.860722, 3.108245], [45.860977, 3.108404], [45.861381, 3.108703], [45.861653, 3.108853], [45.861979, 3.109132], [45.862167, 3.109387], [45.862367, 3.109556], [45.862562, 3.109617], [45.862898, 3.109518], [45.863138, 3.109541], [45.863327, 3.109708], [45.863954, 3.109882], [45.864319, 3.110143], [45.864461, 3.109996], [45.864999, 3.109789], [45.865573, 3.1094], [45.865768, 3.109389], [45.866024, 3.109318], [45.866281, 3.109109], [45.866504, 3.109117], [45.866677, 3.108893], [45.866847, 3.10882], [45.867, 3.108653], [45.867487, 3.109391], [45.867542, 3.109559], [45.867624, 3.109581], [45.867841, 3.109513], [45.868082, 3.10939], [45.8686, 3.109455], [45.868827, 3.109547], [45.869257, 3.109913], [45.869274, 3.110045], [45.869433, 3.110179], [45.869802, 3.110621], [45.869891, 3.110806], [45.870132, 3.110882], [45.871869, 3.112467], [45.872106, 3.112655], [45.872437, 3.112978], [45.872349, 3.113516], [45.871837, 3.11414], [45.8712, 3.114787], [45.870913, 3.115174], [45.870186, 3.116288], [45.869916, 3.116754], [45.869176, 3.117882], [45.868939, 3.118292], [45.868908, 3.118586], [45.869297, 3.11851], [45.869655, 3.118416], [45.870472, 3.118164], [45.87084, 3.118032], [45.871662, 3.117689], [45.87236, 3.117363], [45.874618, 3.116292], [45.87506, 3.116298], [45.875212, 3.116277], [45.875741, 3.116315], [45.876135, 3.11637], [45.876666, 3.116385], [45.877253, 3.116366], [45.877981, 3.116396], [45.878399, 3.116438], [45.878631, 3.116512], [45.87861, 3.116598], [45.878236, 3.118874], [45.878179, 3.119087], [45.878044, 3.119346], [45.877875, 3.119538], [45.877063, 3.120315], [45.877941, 3.120629], [45.878148, 3.120727], [45.878047, 3.121232], [45.877753, 3.121768], [45.877645, 3.121924], [45.87725, 3.122683], [45.877163, 3.122922], [45.876901, 3.123332], [45.876539, 3.12383], [45.876304, 3.124123], [45.875983, 3.124594], [45.876052, 3.124688], [45.876404, 3.125037], [45.876232, 3.125281], [45.876136, 3.125513], [45.876013, 3.125914], [45.875966, 3.126145], [45.87653, 3.125888], [45.876643, 3.125872], [45.876349, 3.126557], [45.875882, 3.127479], [45.875665, 3.12794], [45.875485, 3.128705], [45.875372, 3.129142], [45.875209, 3.129634], [45.874977, 3.130036], [45.873866, 3.131554], [45.873704, 3.131849], [45.873523, 3.13238], [45.873345, 3.133115], [45.87326, 3.133958], [45.873142, 3.134618], [45.872849, 3.134809], [45.87259, 3.135208], [45.871873, 3.136121], [45.87115, 3.137016], [45.870559, 3.142897], [45.870504, 3.143269], [45.870543, 3.143634], [45.870477, 3.144125], [45.870253, 3.14649], [45.87017, 3.147084], [45.86994, 3.147036], [45.869842, 3.147083], [45.869798, 3.147604], [45.869767, 3.148256], [45.869641, 3.149676], [45.869559, 3.15077], [45.869517, 3.151103], [45.869764, 3.151116], [45.870132, 3.150863], [45.870427, 3.150718], [45.870125, 3.153885], [45.870744, 3.153975], [45.870663, 3.154439], [45.870445, 3.155308], [45.870287, 3.155793], [45.870014, 3.156521]],
    },
    // Aubière (63) — full commune (780.0 ha)
    aubiere: {
      center: [45.752, 3.1272],
      polygon: [[45.740821, 3.153125], [45.740741, 3.152862], [45.739791, 3.149928], [45.739702, 3.149488], [45.7401, 3.149009], [45.740621, 3.148279], [45.740862, 3.147897], [45.741216, 3.147228], [45.74158, 3.146411], [45.741735, 3.145952], [45.741933, 3.145466], [45.742423, 3.143939], [45.742529, 3.143551], [45.742748, 3.142595], [45.742851, 3.142028], [45.743054, 3.141098], [45.743263, 3.140474], [45.743448, 3.140106], [45.743237, 3.139796], [45.743184, 3.139483], [45.743209, 3.139231], [45.743309, 3.138914], [45.743304, 3.138724], [45.743168, 3.13846], [45.742984, 3.138291], [45.742612, 3.13767], [45.742446, 3.137276], [45.742278, 3.136707], [45.741941, 3.135135], [45.741377, 3.132813], [45.741219, 3.131981], [45.740995, 3.130945], [45.740693, 3.129451], [45.740431, 3.128208], [45.740725, 3.127967], [45.740829, 3.127958], [45.741134, 3.127779], [45.741308, 3.127784], [45.741508, 3.127901], [45.74163, 3.12742], [45.741705, 3.127231], [45.741949, 3.126441], [45.741864, 3.12594], [45.74184, 3.125522], [45.741713, 3.124703], [45.741459, 3.123565], [45.741246, 3.122773], [45.741002, 3.122233], [45.740646, 3.121574], [45.740463, 3.121301], [45.740331, 3.120732], [45.740343, 3.120466], [45.740469, 3.118992], [45.740501, 3.1185], [45.740686, 3.117272], [45.741016, 3.115654], [45.741061, 3.115403], [45.741096, 3.114972], [45.74107, 3.114239], [45.741096, 3.113851], [45.741192, 3.113069], [45.741226, 3.112912], [45.741414, 3.112528], [45.741646, 3.11195], [45.741804, 3.111707], [45.741991, 3.111482], [45.743004, 3.11063], [45.7432, 3.110483], [45.743179, 3.110309], [45.743239, 3.109918], [45.74347, 3.108899], [45.743549, 3.108353], [45.743679, 3.1078], [45.74411, 3.106887], [45.744226, 3.106684], [45.744612, 3.106218], [45.744729, 3.106046], [45.744865, 3.105729], [45.745123, 3.104972], [45.74559, 3.104144], [45.745847, 3.103463], [45.746032, 3.10307], [45.746137, 3.102761], [45.746221, 3.101665], [45.746236, 3.101366], [45.746496, 3.101136], [45.747197, 3.100648], [45.747448, 3.100305], [45.747602, 3.100198], [45.747715, 3.100753], [45.748085, 3.101863], [45.748556, 3.10312], [45.749009, 3.102687], [45.74902, 3.102717], [45.749562, 3.102323], [45.749632, 3.102527], [45.749707, 3.10242], [45.750244, 3.102087], [45.750294, 3.102116], [45.751152, 3.101738], [45.751255, 3.101826], [45.752193, 3.102769], [45.752623, 3.103216], [45.753002, 3.103555], [45.753281, 3.103411], [45.755284, 3.102537], [45.75551, 3.102465], [45.756106, 3.102151], [45.75647, 3.101999], [45.756579, 3.10219], [45.757209, 3.103066], [45.758695, 3.101702], [45.758934, 3.101591], [45.759063, 3.101669], [45.759213, 3.101686], [45.759286, 3.101755], [45.759639, 3.102327], [45.760292, 3.103073], [45.760861, 3.103675], [45.761111, 3.10396], [45.761276, 3.104234], [45.76136, 3.10451], [45.761417, 3.105004], [45.761749, 3.104961], [45.763515, 3.105002], [45.763716, 3.105021], [45.763464, 3.106785], [45.763233, 3.108358], [45.763233, 3.10869], [45.763308, 3.109049], [45.763394, 3.109256], [45.76377, 3.109901], [45.764184, 3.110639], [45.764354, 3.110847], [45.764243, 3.111179], [45.76415, 3.112217], [45.763843, 3.116099], [45.76374, 3.117248], [45.763692, 3.117518], [45.76356, 3.117956], [45.763378, 3.118329], [45.763199, 3.118597], [45.762897, 3.118907], [45.762348, 3.119341], [45.761515, 3.119981], [45.76109, 3.120412], [45.760781, 3.120828], [45.760275, 3.121774], [45.758053, 3.126056], [45.757654, 3.126864], [45.757478, 3.127279], [45.757336, 3.127544], [45.756929, 3.127812], [45.756708, 3.128013], [45.756942, 3.128407], [45.757054, 3.128537], [45.757227, 3.128641], [45.757432, 3.128678], [45.757823, 3.128932], [45.75791, 3.129024], [45.758129, 3.129434], [45.758659, 3.130165], [45.7588, 3.130403], [45.758933, 3.13055], [45.759083, 3.13082], [45.759219, 3.131248], [45.759494, 3.132404], [45.759622, 3.132593], [45.759938, 3.132706], [45.760071, 3.133015], [45.760197, 3.133135], [45.760384, 3.133413], [45.760502, 3.133474], [45.7609, 3.133228], [45.760915, 3.133281], [45.760782, 3.134117], [45.760563, 3.135237], [45.760097, 3.137546], [45.759875, 3.13888], [45.759765, 3.140055], [45.759633, 3.141291], [45.759516, 3.142208], [45.759443, 3.142661], [45.759293, 3.143383], [45.759105, 3.144056], [45.758826, 3.144845], [45.758554, 3.145448], [45.75822, 3.146139], [45.757813, 3.14702], [45.757498, 3.147753], [45.757343, 3.148176], [45.756874, 3.14951], [45.756639, 3.150083], [45.756514, 3.150566], [45.756352, 3.15144], [45.756339, 3.151703], [45.756284, 3.15357], [45.756198, 3.154114], [45.755728, 3.153889], [45.755443, 3.153576], [45.755424, 3.153475], [45.755558, 3.152157], [45.755577, 3.151213], [45.755567, 3.150857], [45.755496, 3.150703], [45.754522, 3.150667], [45.750273, 3.150343], [45.750008, 3.150319], [45.745358, 3.149983], [45.745207, 3.150007], [45.743012, 3.151583]],
    },
    // Aulnat (63) — full commune (432.0 ha)
    aulnat: {
      center: [45.7924, 3.1726],
      polygon: [[45.79781, 3.18688], [45.797744, 3.185448], [45.79728, 3.184749], [45.797235, 3.184917], [45.796577, 3.184894], [45.796543, 3.184637], [45.795514, 3.184736], [45.79561, 3.183982], [45.793754, 3.18428], [45.792739, 3.184349], [45.792142, 3.184366], [45.79165, 3.184346], [45.791003, 3.184236], [45.788683, 3.184326], [45.788701, 3.18412], [45.788696, 3.183335], [45.788557, 3.182408], [45.788382, 3.181596], [45.788284, 3.18126], [45.78801, 3.180561], [45.787734, 3.180057], [45.787457, 3.179692], [45.787252, 3.179305], [45.787066, 3.178774], [45.786915, 3.178399], [45.786657, 3.177675], [45.786098, 3.176498], [45.785848, 3.176096], [45.785688, 3.175528], [45.785325, 3.174496], [45.785255, 3.174327], [45.785014, 3.173873], [45.784943, 3.173693], [45.784713, 3.173397], [45.784614, 3.173326], [45.783975, 3.173172], [45.783738, 3.173059], [45.783258, 3.172564], [45.782638, 3.171968], [45.781365, 3.170816], [45.781178, 3.170627], [45.78096, 3.170334], [45.780716, 3.169919], [45.780673, 3.16974], [45.780583, 3.169597], [45.780478, 3.169313], [45.780326, 3.169054], [45.780139, 3.168833], [45.780013, 3.168613], [45.779782, 3.168032], [45.77964, 3.167734], [45.779542, 3.167604], [45.779239, 3.16711], [45.779015, 3.166775], [45.778855, 3.16645], [45.778732, 3.166088], [45.778444, 3.16597], [45.778192, 3.165952], [45.778067, 3.165886], [45.778041, 3.165693], [45.778079, 3.165283], [45.777985, 3.165141], [45.778001, 3.164858], [45.778219, 3.162301], [45.778895, 3.162387], [45.781572, 3.162011], [45.781738, 3.161981], [45.781955, 3.161886], [45.782272, 3.161698], [45.782466, 3.161511], [45.782692, 3.16136], [45.782798, 3.161057], [45.78297, 3.160808], [45.783378, 3.160067], [45.783776, 3.159531], [45.784128, 3.159293], [45.784318, 3.159242], [45.786688, 3.158554], [45.787245, 3.158419], [45.787876, 3.158363], [45.788209, 3.158366], [45.788496, 3.158435], [45.788999, 3.158622], [45.790651, 3.159299], [45.790858, 3.159366], [45.791881, 3.159623], [45.792378, 3.159632], [45.792547, 3.159562], [45.793522, 3.159593], [45.793642, 3.159573], [45.793989, 3.159325], [45.79453, 3.159248], [45.794705, 3.159267], [45.796916, 3.159953], [45.797136, 3.160055], [45.797273, 3.160196], [45.797466, 3.160565], [45.797866, 3.160374], [45.798, 3.160891], [45.798172, 3.161237], [45.798403, 3.161523], [45.798681, 3.161728], [45.798997, 3.16182], [45.799601, 3.161916], [45.800305, 3.162066], [45.800653, 3.162048], [45.800988, 3.161955], [45.801555, 3.161823], [45.8018, 3.161892], [45.801872, 3.16195], [45.801973, 3.161785], [45.802108, 3.161653], [45.802701, 3.161502], [45.803083, 3.161356], [45.803218, 3.161264], [45.803283, 3.161424], [45.804011, 3.161594], [45.805798, 3.162045], [45.806639, 3.162314], [45.806813, 3.163655], [45.806668, 3.163662], [45.803486, 3.163377], [45.803712, 3.164543], [45.803764, 3.1649], [45.803783, 3.16528], [45.803778, 3.165738], [45.803794, 3.166213], [45.803791, 3.167119], [45.803857, 3.167827], [45.803923, 3.169179], [45.803946, 3.169511], [45.804049, 3.170292], [45.80402, 3.17049], [45.80448, 3.170914], [45.805029, 3.17155], [45.805272, 3.171881], [45.805387, 3.172071], [45.805702, 3.17268], [45.799804, 3.18549]],
    },
    // Beaumont (63) — full commune (400.5 ha)
    beaumont: {
      center: [45.75, 3.0853],
      polygon: [[45.745123, 3.104972], [45.744829, 3.104679], [45.744201, 3.104189], [45.743549, 3.103829], [45.74319, 3.10351], [45.743828, 3.102297], [45.743206, 3.101681], [45.743507, 3.100713], [45.743373, 3.10056], [45.743511, 3.100027], [45.74388, 3.099357], [45.744021, 3.097884], [45.744461, 3.094964], [45.744526, 3.094504], [45.744281, 3.094612], [45.743881, 3.094857], [45.74298, 3.095494], [45.742792, 3.094649], [45.74273, 3.09457], [45.742328, 3.09432], [45.742121, 3.094294], [45.742269, 3.093425], [45.742429, 3.092669], [45.742481, 3.092264], [45.742363, 3.092259], [45.742388, 3.091757], [45.742421, 3.091504], [45.742335, 3.091342], [45.742385, 3.090892], [45.742521, 3.090801], [45.742608, 3.089306], [45.742654, 3.089026], [45.742734, 3.089052], [45.742817, 3.088447], [45.74252, 3.088378], [45.74221, 3.088277], [45.741743, 3.088153], [45.740851, 3.087821], [45.740523, 3.087754], [45.740267, 3.087761], [45.740167, 3.087821], [45.740006, 3.087738], [45.739288, 3.087134], [45.739264, 3.087005], [45.739484, 3.085428], [45.739548, 3.084888], [45.739654, 3.084606], [45.739794, 3.084873], [45.739902, 3.084954], [45.740157, 3.085058], [45.74045, 3.085131], [45.740685, 3.085257], [45.741025, 3.083789], [45.741191, 3.083782], [45.741288, 3.082521], [45.741315, 3.082254], [45.741313, 3.081549], [45.741675, 3.081484], [45.742119, 3.081427], [45.742131, 3.081081], [45.742174, 3.080583], [45.742305, 3.079607], [45.74239, 3.078689], [45.742416, 3.078255], [45.742677, 3.078142], [45.743054, 3.077888], [45.743593, 3.077472], [45.743782, 3.077376], [45.743877, 3.07719], [45.743828, 3.076952], [45.743644, 3.076572], [45.743664, 3.076206], [45.743648, 3.076087], [45.74346, 3.075839], [45.743419, 3.07546], [45.74349, 3.0752], [45.743728, 3.075141], [45.74403, 3.074888], [45.743863, 3.074573], [45.743663, 3.074289], [45.743381, 3.073841], [45.743159, 3.073389], [45.743129, 3.073282], [45.743586, 3.073004], [45.743724, 3.072807], [45.743853, 3.0728], [45.744596, 3.072308], [45.744877, 3.072272], [45.745671, 3.071985], [45.745917, 3.071697], [45.74602, 3.07148], [45.746108, 3.071217], [45.746173, 3.070864], [45.746214, 3.070804], [45.746786, 3.070167], [45.747102, 3.070363], [45.747257, 3.070562], [45.747353, 3.070794], [45.747523, 3.07048], [45.747696, 3.069822], [45.74794, 3.068714], [45.747977, 3.06841], [45.748119, 3.068438], [45.748605, 3.068632], [45.748779, 3.068811], [45.748908, 3.068877], [45.749274, 3.06874], [45.749503, 3.068453], [45.749657, 3.068385], [45.749725, 3.068273], [45.749942, 3.068173], [45.750159, 3.068026], [45.750504, 3.067846], [45.75077, 3.067673], [45.751119, 3.067254], [45.751431, 3.066961], [45.751494, 3.066827], [45.751635, 3.066076], [45.751743, 3.065842], [45.752169, 3.065661], [45.752469, 3.066597], [45.752653, 3.067274], [45.752659, 3.067483], [45.752612, 3.067959], [45.752595, 3.068543], [45.752676, 3.068975], [45.752775, 3.069233], [45.752825, 3.069745], [45.752806, 3.070105], [45.752736, 3.070562], [45.753006, 3.070811], [45.753314, 3.071036], [45.753444, 3.071168], [45.753631, 3.071467], [45.753951, 3.072041], [45.75411, 3.072283], [45.754191, 3.072677], [45.754189, 3.073085], [45.754219, 3.073216], [45.754465, 3.073645], [45.754685, 3.074067], [45.754778, 3.074197], [45.755016, 3.074377], [45.755428, 3.074341], [45.755448, 3.074469], [45.755778, 3.076025], [45.755992, 3.077161], [45.756063, 3.077472], [45.756458, 3.079003], [45.756668, 3.080018], [45.756797, 3.080759], [45.756463, 3.080783], [45.75653, 3.081169], [45.756519, 3.081377], [45.756358, 3.082027], [45.75647, 3.082363], [45.756553, 3.082876], [45.756555, 3.083185], [45.756788, 3.08314], [45.756865, 3.083605], [45.757021, 3.083782], [45.757185, 3.084138], [45.757481, 3.084851], [45.757614, 3.08522], [45.757702, 3.085528], [45.757724, 3.085734], [45.757674, 3.085879], [45.758021, 3.086325], [45.758269, 3.086681], [45.758522, 3.086948], [45.758703, 3.087258], [45.758812, 3.087539], [45.758909, 3.087879], [45.758981, 3.087973], [45.75956, 3.087902], [45.75986, 3.087802], [45.760122, 3.0878], [45.7607, 3.088641], [45.760454, 3.08886], [45.760169, 3.089073], [45.759651, 3.089227], [45.759336, 3.089369], [45.759012, 3.08958], [45.757743, 3.090078], [45.757559, 3.0902], [45.757313, 3.090309], [45.757221, 3.090461], [45.757138, 3.090808], [45.7571, 3.091321], [45.756961, 3.092116], [45.756686, 3.092795], [45.756631, 3.093026], [45.756699, 3.093708], [45.756689, 3.093888], [45.756536, 3.094554], [45.756466, 3.095337], [45.756355, 3.095719], [45.756247, 3.096512], [45.756014, 3.096442], [45.755728, 3.097885], [45.755804, 3.098388], [45.756165, 3.098694], [45.758376, 3.100269], [45.758534, 3.100438], [45.758768, 3.100848], [45.758838, 3.101092], [45.758934, 3.101591], [45.758695, 3.101702], [45.757209, 3.103066], [45.756579, 3.10219], [45.75647, 3.101999], [45.756106, 3.102151], [45.75551, 3.102465], [45.755284, 3.102537], [45.753281, 3.103411], [45.753002, 3.103555], [45.752623, 3.103216], [45.752193, 3.102769], [45.751255, 3.101826], [45.751152, 3.101738], [45.750294, 3.102116], [45.750244, 3.102087], [45.749707, 3.10242], [45.749632, 3.102527], [45.749562, 3.102323], [45.74902, 3.102717], [45.749009, 3.102687], [45.748556, 3.10312], [45.748085, 3.101863], [45.747715, 3.100753], [45.747602, 3.100198], [45.747448, 3.100305], [45.747197, 3.100648], [45.746496, 3.101136], [45.746236, 3.101366], [45.746221, 3.101665], [45.746137, 3.102761], [45.746032, 3.10307], [45.745847, 3.103463], [45.74559, 3.104144]],
    },
  };

  // =========================================================================
  // Translations (EN / FR) synced with swingingbottle.com's `sb-lang`
  // =========================================================================
  const I18N = {
    en: {
      navFounder: "Founder",
      navContact: "Contact",
      appTitle: "Parking Prospector",
      appSubtitle:
        "Draw a zone anywhere in France to detect outdoor car parks, identify sites subject to Loi Huwart solar canopy obligations (≥ 1,500 m²), and score their solar production potential.",
      searchLabel: "Search a French address, retail park or city",
      searchPlaceholder: "e.g. Clermont-Ferrand, Aubière, Aulnat…",
      quickZones: "Quick demo zones:",
      zoneLabel: "1. Target Zone",
      selectZone: "Draw Polygon",
      undoPoint: "Undo",
      cancelDraw: "Cancel (Esc)",
      selectHint: "Click to place points; click the 1st point to close loop",
      closeLoopHint: "Click the highlighted 1st point to finish polygon",
      advancedOptions: "Solar Canopy & Loi Huwart Parameters",
      optEfficiency: "Panel efficiency (η)",
      optMinArea: "Min parking area",
      optCoverage: "Canopy coverage",
      optTilt: "Canopy tilt",
      covAper50: "50% Full Solar",
      covHuwart175: "17.5% Huwart Min PV",
      analyzeBtn: "Detect Car Parks & Score Potential",
      analyzingBtn: "Analyzing…",
      resultsHeading: "2. Car Park Prospection Results",
      kpiYield: "Annual Yield",
      kpiCanopyArea: "Canopy PV Area",
      kpiParkings: "Car Parks",
      kpiCo2: "CO₂ Avoided",
      filterAll: "All",
      filterHuwart: "Loi Huwart (≥1,500 m²)",
      filter2026: "2026 (≥10,000 m²)",
      filterMinScore: "Min score:",
      mapOrtho: "Satellite",
      mapPlan: "Map",
      mapCadastre: "Cadastre",
      legendTitle: "Canopy Score (/100)",
      mapHint: "Click Draw Polygon, place points on the map, and click the first point to close the loop.",
      stageQueued: "Queued",
      stageStarting: "Starting analysis",
      stageAcquisition: "Loading site imagery",
      stageGeometry3d: "3D shading analysis",
      stageSegmentation: "Detecting car parks & trees",
      stageScoring: "Scoring solar yield & Loi Huwart",
      stageCompleted: "Completed",
      noParkings: "No car parks match the current filter.",
      zoneTooLarge:
        "Selected zone is too large ({area}). Please choose a smaller selection zone (max 1 km² / 100 ha) for a quicker response.",
      zoneTooSmall: "Zone is too small (minimum 100 m²).",
      outdoorParking: "Outdoor Car Park",
      tier_huwart_2026: "Loi Huwart · 2026 (≥1 ha)",
      tier_huwart_2028: "Loi Huwart · 2028 (≥1,500 m²)",
      tier_exempt_trees: "Tree Exempt (≥50%)",
      tier_voluntary: "Below 1,500 m²",
      grossArea: "Gross Area",
      netArea: "Net Usable",
      canopyArea: "Canopy PV",
      huwartMin: "Huwart Min (17.5%)",
      treeCanopy: "Tree Canopy",
      spaces: "Est. Spaces",
      shading: "Unshaded (+3m)",
      estYield: "Est. Yield",
      peakPower: "Peak Power",
      slopeAz: "Slope / Canopy Az.",
      visualCue: "Detected Cue",
      cue_slots_and_cars: "Car Slots + Parked Cars",
      cue_car_slots: "Car Slots (Empty)",
      cue_parked_cars: "Parked Cars",
      cue_vector_map: "Map Footprint",
      carsUnit: "cars",
    },
    fr: {
      navFounder: "Fondateur",
      navContact: "Contact",
      appTitle: "Parking Prospector",
      appSubtitle:
        "Tracez une zone partout en France pour détecter les parkings extérieurs, identifier les sites soumis aux obligations d'ombrières de la loi Huwart (≥ 1 500 m²) et évaluer leur potentiel de production solaire.",
      searchLabel: "Rechercher une adresse, zone commerciale ou ville",
      searchPlaceholder: "ex. Clermont-Ferrand, Aubière, Aulnat…",
      quickZones: "Zones de démo rapides :",
      zoneLabel: "1. Zone cible",
      selectZone: "Tracer un polygone",
      undoPoint: "Annuler pt",
      cancelDraw: "Annuler (Échap)",
      selectHint: "Cliquez pour placer les points ; cliquez sur le 1er point pour fermer",
      closeLoopHint: "Cliquez sur le 1er point pour terminer le polygone",
      advancedOptions: "Paramètres Ombrières & Loi Huwart",
      optEfficiency: "Rendement panneau (η)",
      optMinArea: "Surface parking min.",
      optCoverage: "Taux de couverture",
      optTilt: "Inclinaison ombrière",
      covAper50: "50 % Tout Solaire",
      covHuwart175: "17,5 % Min. PV Huwart",
      analyzeBtn: "Détecter les Parkings & Scorer",
      analyzingBtn: "Analyse en cours…",
      resultsHeading: "2. Résultats de Prospection Parkings",
      kpiYield: "Production Annuelle",
      kpiCanopyArea: "Surface Ombrières PV",
      kpiParkings: "Parkings Détectés",
      kpiCo2: "CO₂ Évité",
      filterAll: "Tous",
      filterHuwart: "Loi Huwart (≥ 1 500 m²)",
      filter2026: "2026 (≥ 10 000 m²)",
      filterMinScore: "Score min. :",
      mapOrtho: "Satellite",
      mapPlan: "Plan",
      mapCadastre: "Cadastre",
      legendTitle: "Score Ombrières (/100)",
      mapHint: "Cliquez sur Tracer un polygone, placez vos points, puis cliquez sur le 1er point pour fermer la boucle.",
      stageQueued: "En file d'attente",
      stageStarting: "Démarrage de l'analyse",
      stageAcquisition: "Chargement imagerie du site",
      stageGeometry3d: "Analyse 3D & ombrage",
      stageSegmentation: "Détection parkings & arbres",
      stageScoring: "Scoring solaire & Loi Huwart",
      stageCompleted: "Terminé",
      noParkings: "Aucun parking ne correspond aux filtres sélectionnés.",
      zoneTooLarge:
        "La zone sélectionnée est trop grande ({area}). Veuillez choisir une zone de sélection plus petite (max 1 km² / 100 ha) pour une réponse plus rapide.",
      zoneTooSmall: "La zone est trop petite (minimum 100 m²).",
      outdoorParking: "Parking Extérieur",
      tier_huwart_2026: "Loi Huwart · 2026 (≥ 1 ha)",
      tier_huwart_2028: "Loi Huwart · 2028 (≥ 1 500 m²)",
      tier_exempt_trees: "Exonéré Arbres (≥ 50 %)",
      tier_voluntary: "Hors seuil (< 1 500 m²)",
      grossArea: "Surface Brute",
      netArea: "Surface Utile",
      canopyArea: "Ombrières PV",
      huwartMin: "Min. Huwart (17,5 %)",
      treeCanopy: "Canopée Arbres",
      spaces: "Places est.",
      shading: "Ensoleillement (+3m)",
      estYield: "Prod. estimée",
      peakPower: "Puissance Crête",
      slopeAz: "Pente / Azimut PV",
      visualCue: "Détection",
      cue_slots_and_cars: "Places + Voitures garées",
      cue_car_slots: "Places vides tracées",
      cue_parked_cars: "Voitures garées",
      cue_vector_map: "Emprise carte",
      carsUnit: "voitures",
    },
  };

  let currentLang = (() => {
    try {
      const saved = localStorage.getItem("sb-lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch (_) {}
    return navigator.language && navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
  })();

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function applyLanguage(lang) {
    currentLang = lang === "fr" ? "fr" : "en";
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem("sb-lang", currentLang);
    } catch (_) {}

    document.querySelectorAll("[data-sp-i18n]").forEach((el) => {
      const key = el.getAttribute("data-sp-i18n");
      if (key && I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
    });
    document.querySelectorAll("[data-sp-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-sp-placeholder");
      if (key && I18N[currentLang][key]) el.setAttribute("placeholder", I18N[currentLang][key]);
    });

    const langFlag = document.getElementById("langFlag");
    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-option") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
      if (active && langFlag) {
        const flagSvg = btn.querySelector(".lang-switch__flag");
        if (flagSvg) langFlag.innerHTML = flagSvg.innerHTML;
      }
    });

    if (lastResult) renderResults(lastResult);
  }

  // Header nav & language dropdown interactions
  const langSwitch = document.getElementById("langSwitch");
  const langBtn = document.getElementById("langBtn");
  if (langBtn && langSwitch) {
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = langSwitch.classList.toggle("is-open");
      langBtn.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang-option"));
        langSwitch.classList.remove("is-open");
        langBtn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", () => {
      langSwitch.classList.remove("is-open");
      langBtn.setAttribute("aria-expanded", "false");
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Coverage quick presets
  document.querySelectorAll("[data-coverage-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("coverageInput").value = btn.getAttribute("data-coverage-preset");
    });
  });

  // =========================================================================
  // Leaflet Map Setup (IGN Géoplateforme WMTS + OSM + Cadastre)
  // =========================================================================
  const map = L.map("map", {
    center: [45.7772, 3.0870],
    zoom: 13,
    maxZoom: 20,
    minZoom: 6,
    zoomControl: true,
  });

  const basemaps = {
    ortho: L.tileLayer(
      "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
        "&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&FORMAT=image/jpeg" +
        "&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
      {
        maxZoom: 20,
        maxNativeZoom: 19,
        attribution: "&copy; IGN Géoplateforme — BD ORTHO",
      }
    ),
    plan: L.tileLayer(
      "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
        "&LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&STYLE=normal&FORMAT=image/png" +
        "&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
      {
        maxZoom: 20,
        maxNativeZoom: 19,
        attribution: "&copy; IGN Géoplateforme — Plan IGN v2",
      }
    ),
    osm: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 20,
      maxNativeZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }),
  };

  const cadastreLayer = L.tileLayer(
    "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
      "&LAYER=CADASTRALPARCELS.PARCELLAIRE_EXPRESS&STYLE=PCI%20vecteur&FORMAT=image/png" +
      "&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
    {
      maxZoom: 20,
      maxNativeZoom: 19,
      opacity: 0.72,
      attribution: "&copy; IGN Cadastre",
    }
  );

  let activeBasemapKey = "ortho";
  basemaps.ortho.addTo(map);

  document.querySelectorAll("[data-basemap]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-basemap");
      if (!basemaps[key] || key === activeBasemapKey) return;
      map.removeLayer(basemaps[activeBasemapKey]);
      basemaps[key].addTo(map);
      if (document.getElementById("cadastreToggle").checked) {
        cadastreLayer.bringToFront();
      }
      activeBasemapKey = key;
      document.querySelectorAll("[data-basemap]").forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
    });
  });

  document.getElementById("cadastreToggle").addEventListener("change", (e) => {
    if (e.target.checked) {
      cadastreLayer.addTo(map);
      cadastreLayer.bringToFront();
    } else {
      map.removeLayer(cadastreLayer);
    }
  });

  // Drawing layer & results layer
  const drawnItems = new L.FeatureGroup().addTo(map);
  const parkingsLayer = L.geoJSON(null, {
    style: styleParkingFeature,
    onEachFeature: bindParkingInteractions,
  }).addTo(map);

  const drawStyle = {
    color: "#ebb41c",
    weight: 3,
    fillColor: "#ebb41c",
    fillOpacity: 0.14,
    dashArray: "6 5",
  };

  let currentPolygonGeoJSON = null;
  let currentZoneAreaM2 = 0;
  let lastResult = null;
  let parkingLayerById = new Map();
  let selectedParkingId = null;
  let activeTierFilter = "all";
  let isRunning = false;

  function computePolygonAreaM2(latlngs) {
    if (!latlngs || latlngs.length < 3) return 0;
    const R = 6378137;
    const meanLat = latlngs.reduce((acc, p) => acc + p.lat, 0) / latlngs.length;
    const cosLat = Math.cos((meanLat * Math.PI) / 180);
    let area = 0;
    for (let i = 0; i < latlngs.length; i++) {
      const p1 = latlngs[i];
      const p2 = latlngs[(i + 1) % latlngs.length];
      const x1 = ((p1.lng * Math.PI) / 180) * R * cosLat;
      const y1 = ((p1.lat * Math.PI) / 180) * R;
      const x2 = ((p2.lng * Math.PI) / 180) * R * cosLat;
      const y2 = ((p2.lat * Math.PI) / 180) * R;
      area += x1 * y2 - x2 * y1;
    }
    return Math.abs(area) / 2;
  }

  function computeLayerAreaM2(layer) {
    const latlngs = layer.getLatLngs();
    if (!Array.isArray(latlngs) || !latlngs.length) return 0;
    // Polygon: [outerRing, ...holes]; MultiPolygon: [[outerRing, ...holes], ...]
    if (Array.isArray(latlngs[0]) && latlngs[0].length && Array.isArray(latlngs[0][0])) {
      return latlngs.reduce((sum, polyRings) => sum + computePolygonAreaM2(polyRings[0] || []), 0);
    }
    return computePolygonAreaM2(Array.isArray(latlngs[0]) ? latlngs[0] : latlngs);
  }

  function formatArea(m2) {
    if (m2 >= 1_000_000) return `${(m2 / 1_000_000).toFixed(2)} km²`;
    if (m2 >= 10_000) return `${(m2 / 10_000).toFixed(2)} ha`;
    return `${Math.round(m2).toLocaleString()} m²`;
  }

  function setZoneLayer(layer) {
    drawnItems.clearLayers();
    drawnItems.addLayer(layer);
    currentZoneAreaM2 = computeLayerAreaM2(layer);
    currentPolygonGeoJSON = layer.toGeoJSON().geometry;

    const badge = document.getElementById("zoneAreaBadge");
    document.getElementById("zoneAreaWrap").hidden = false;
    badge.textContent = formatArea(currentZoneAreaM2);
    const tooSmall = currentZoneAreaM2 < MIN_ZONE_AREA_M2;
    const tooLarge = currentZoneAreaM2 > MAX_ZONE_AREA_M2;
    badge.classList.toggle("sp-area-badge--warn", tooSmall || tooLarge);

    document.getElementById("analyzeBtn").disabled = tooSmall || isRunning;
    document.getElementById("mapHint").hidden = true;

    hideError();
    if (tooSmall) {
      showError(t("zoneTooSmall"));
    }
  }

  function clearZone() {
    drawnItems.clearLayers();
    parkingsLayer.clearLayers();
    parkingLayerById.clear();
    currentPolygonGeoJSON = null;
    currentZoneAreaM2 = 0;
    lastResult = null;
    selectedParkingId = null;

    document.getElementById("zoneAreaWrap").hidden = true;
    document.getElementById("analyzeBtn").disabled = true;
    document.getElementById("resultsSection").hidden = true;
    document.getElementById("progressCard").hidden = true;
    document.getElementById("mapHint").hidden = false;
    hideError();
  }

  const drawBanner = document.getElementById("drawBanner");
  const drawBannerText = document.getElementById("drawBannerText");
  const drawLiveDims = document.getElementById("drawLiveDims");
  const undoDrawBtn = document.getElementById("undoDrawBtn");
  const mapContainer = map.getContainer();

  const CLOSE_LOOP_PX = 16;
  let polyDrawState = null; // { points, group, polyline, rubberLine, previewPoly, markers, hoverClose }

  function styleFirstMarker(marker, canClose, isHovering) {
    if (!marker) return;
    if (canClose && isHovering) {
      marker.setRadius(9);
      marker.setStyle({
        color: "#ffffff",
        weight: 2.5,
        fillColor: "#16a34a",
        fillOpacity: 1,
      });
    } else if (canClose) {
      marker.setRadius(7);
      marker.setStyle({
        color: "#1f1d1e",
        weight: 2.5,
        fillColor: "#16a34a",
        fillOpacity: 0.95,
      });
    } else {
      marker.setRadius(6);
      marker.setStyle({
        color: "#1f1d1e",
        weight: 2,
        fillColor: "#ebb41c",
        fillOpacity: 1,
      });
    }
  }

  function isNearFirstPoint(latlng) {
    if (!polyDrawState || polyDrawState.points.length < 3) return false;
    const p0 = map.latLngToContainerPoint(polyDrawState.points[0]);
    const pCurr = map.latLngToContainerPoint(latlng);
    return p0.distanceTo(pCurr) <= CLOSE_LOOP_PX;
  }

  function updatePolyPreview(cursorLatLng) {
    if (!polyDrawState) return;
    const pts = polyDrawState.points;
    const canClose = pts.length >= 3;
    const nearFirst = Boolean(cursorLatLng && isNearFirstPoint(cursorLatLng));
    polyDrawState.hoverClose = nearFirst;

    polyDrawState.polyline.setLatLngs(pts);

    if (pts.length > 0 && cursorLatLng) {
      const target = nearFirst ? pts[0] : cursorLatLng;
      polyDrawState.rubberLine.setLatLngs([pts[pts.length - 1], target]);
    } else {
      polyDrawState.rubberLine.setLatLngs([]);
    }

    if (canClose) {
      const previewRing = cursorLatLng && !nearFirst ? [...pts, cursorLatLng] : pts;
      polyDrawState.previewPoly.setLatLngs(previewRing);
      const areaM2 = computePolygonAreaM2(previewRing);
      drawLiveDims.hidden = false;
      drawLiveDims.textContent = `${pts.length} pts · ${formatArea(areaM2)}`;
      drawLiveDims.classList.toggle("is-warn", areaM2 > MAX_ZONE_AREA_M2);
    } else if (pts.length > 0) {
      polyDrawState.previewPoly.setLatLngs([]);
      drawLiveDims.hidden = false;
      drawLiveDims.textContent = `${pts.length} pt${pts.length > 1 ? "s" : ""}`;
      drawLiveDims.classList.remove("is-warn");
    } else {
      polyDrawState.previewPoly.setLatLngs([]);
      drawLiveDims.hidden = true;
    }

    if (undoDrawBtn) undoDrawBtn.hidden = pts.length === 0;
    drawBannerText.textContent = nearFirst ? t("closeLoopHint") : t("selectHint");
    styleFirstMarker(polyDrawState.markers[0], canClose, nearFirst);
  }

  function finishPolyDraw() {
    if (!polyDrawState || polyDrawState.points.length < 3) return;
    const finalPts = polyDrawState.points.slice();
    stopActiveDraw();
    const finalPoly = L.polygon(finalPts, drawStyle);
    setZoneLayer(finalPoly);
  }

  function undoLastPoint() {
    if (!polyDrawState || !polyDrawState.points.length) return;
    polyDrawState.points.pop();
    const removed = polyDrawState.markers.pop();
    if (removed) polyDrawState.group.removeLayer(removed);
    updatePolyPreview(polyDrawState.lastCursor || null);
  }

  function onPolyMapClick(e) {
    if (!polyDrawState) return;
    const pts = polyDrawState.points;

    // Close loop when clicking the first point once >= 3 points exist
    if (pts.length >= 3 && isNearFirstPoint(e.latlng)) {
      finishPolyDraw();
      return;
    }

    // Ignore accidental duplicate micro-click on the previous vertex
    if (pts.length > 0) {
      const prevPt = map.latLngToContainerPoint(pts[pts.length - 1]);
      const currPt = map.latLngToContainerPoint(e.latlng);
      if (prevPt.distanceTo(currPt) < 4) return;
    }

    pts.push(e.latlng);
    const isFirst = pts.length === 1;
    const marker = L.circleMarker(e.latlng, {
      radius: isFirst ? 6 : 5,
      color: "#1f1d1e",
      weight: 2,
      fillColor: "#ebb41c",
      fillOpacity: 1,
      interactive: isFirst,
    }).addTo(polyDrawState.group);

    if (isFirst) {
      marker.on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        if (polyDrawState && polyDrawState.points.length >= 3) {
          finishPolyDraw();
        }
      });
    }

    polyDrawState.markers.push(marker);
    polyDrawState.lastCursor = e.latlng;
    updatePolyPreview(e.latlng);
  }

  function onPolyMouseMove(e) {
    if (!polyDrawState) return;
    polyDrawState.lastCursor = e.latlng;
    updatePolyPreview(e.latlng);
  }

  function startPolyDraw() {
    const alreadyActive = Boolean(polyDrawState);
    stopActiveDraw();
    if (alreadyActive) return;

    const group = L.layerGroup().addTo(map);
    const previewPoly = L.polygon([], {
      color: "transparent",
      weight: 0,
      fillColor: "#ebb41c",
      fillOpacity: 0.16,
      interactive: false,
    }).addTo(group);
    const polyline = L.polyline([], {
      color: "#ebb41c",
      weight: 3,
      interactive: false,
    }).addTo(group);
    const rubberLine = L.polyline([], {
      color: "#ebb41c",
      weight: 2.5,
      dashArray: "6 5",
      interactive: false,
    }).addTo(group);

    polyDrawState = {
      points: [],
      group,
      polyline,
      rubberLine,
      previewPoly,
      markers: [],
      hoverClose: false,
      lastCursor: null,
    };

    map.doubleClickZoom.disable();
    mapContainer.classList.add("is-drawing");

    map.on("click", onPolyMapClick);
    map.on("mousemove", onPolyMouseMove);

    document.getElementById("selectZoneBtn").classList.add("is-active");
    drawBannerText.textContent = t("selectHint");
    drawLiveDims.hidden = true;
    if (undoDrawBtn) undoDrawBtn.hidden = true;
    drawBanner.hidden = false;
    document.getElementById("mapHint").hidden = true;
  }

  function stopActiveDraw() {
    if (polyDrawState) {
      map.removeLayer(polyDrawState.group);
      map.off("click", onPolyMapClick);
      map.off("mousemove", onPolyMouseMove);
      map.doubleClickZoom.enable();
      mapContainer.classList.remove("is-drawing");
      polyDrawState = null;
    }
    drawBanner.hidden = true;
    drawLiveDims.hidden = true;
    if (undoDrawBtn) undoDrawBtn.hidden = true;
    document.getElementById("selectZoneBtn").classList.remove("is-active");
  }

  document.getElementById("selectZoneBtn").addEventListener("click", startPolyDraw);
  if (undoDrawBtn) {
    undoDrawBtn.addEventListener("click", undoLastPoint);
  }
  document.getElementById("cancelDrawBtn").addEventListener("click", stopActiveDraw);
  document.addEventListener("keydown", (e) => {
    if (!polyDrawState) return;
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "Escape") {
      stopActiveDraw();
    } else if (e.key === "Backspace") {
      e.preventDefault();
      undoLastPoint();
    } else if (e.key === "Enter" && polyDrawState.points.length >= 3) {
      e.preventDefault();
      finishPolyDraw();
    }
  });

  document.getElementById("clearZoneBtn").addEventListener("click", () => {
    stopActiveDraw();
    clearZone();
  });

  // Preset demo communes (selects the entire official commune boundary polygon)
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PRESETS[btn.getAttribute("data-preset")];
      if (!p) return;
      stopActiveDraw();
      const poly = L.polygon(p.polygon, drawStyle);
      setZoneLayer(poly);
      map.fitBounds(poly.getBounds(), { padding: [32, 32], maxZoom: 17, animate: true });
    });
  });

  // =========================================================================
  // Address Search (Official French API Adresse — free, no API key)
  // =========================================================================
  const addressInput = document.getElementById("addressInput");
  const searchResults = document.getElementById("searchResults");
  let searchTimer = null;

  async function highlightCommuneContour(citycode, fallbackLatLng, fallbackZoom) {
    try {
      const resp = await fetch(
        `https://geo.api.gouv.fr/communes/${encodeURIComponent(citycode)}?fields=nom,contour&format=json`
      );
      if (!resp.ok) throw new Error("Commune contour unavailable");
      const data = await resp.json();
      const contour = data && data.contour;
      if (!contour || !contour.coordinates) throw new Error("Empty contour");

      let latlngs;
      if (contour.type === "Polygon") {
        latlngs = contour.coordinates[0].map(([lon, lat]) => [lat, lon]);
      } else if (contour.type === "MultiPolygon") {
        latlngs = contour.coordinates.map((poly) => poly[0].map(([lon, lat]) => [lat, lon]));
      } else {
        throw new Error("Unsupported geometry");
      }

      stopActiveDraw();
      const poly = L.polygon(latlngs, drawStyle);
      setZoneLayer(poly);
      map.fitBounds(poly.getBounds(), { padding: [32, 32], maxZoom: 17, animate: true });
    } catch (_) {
      map.flyTo(fallbackLatLng, fallbackZoom, { duration: 0.8 });
    }
  }

  async function searchAddress(query) {
    const q = query.trim();
    if (q.length < 3) {
      searchResults.hidden = true;
      return;
    }
    try {
      const resp = await fetch(
        `https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(q)}&limit=5`
      );
      if (!resp.ok) return;
      const data = await resp.json();
      const feats = data.features || [];
      if (!feats.length) {
        searchResults.hidden = true;
        return;
      }
      searchResults.innerHTML = "";
      feats.forEach((f) => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${escapeHtml(f.properties.label)}</strong><small>${escapeHtml(
          f.properties.context || ""
        )}</small>`;
        li.addEventListener("click", () => {
          const [lon, lat] = f.geometry.coordinates;
          addressInput.value = f.properties.label;
          searchResults.hidden = true;
          if (f.properties.type === "municipality" && f.properties.citycode) {
            highlightCommuneContour(f.properties.citycode, [lat, lon], 14);
          } else {
            map.flyTo([lat, lon], 16, { duration: 0.8 });
          }
        });
        searchResults.appendChild(li);
      });
      searchResults.hidden = false;
    } catch (_) {
      searchResults.hidden = true;
    }
  }

  addressInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => searchAddress(addressInput.value), 260);
  });

  document.getElementById("searchBtn").addEventListener("click", () => {
    searchAddress(addressInput.value);
  });

  addressInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      searchAddress(addressInput.value);
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".sp-search-wrap")) {
      searchResults.hidden = true;
    }
  });

  // =========================================================================
  // Modal Backend API Client
  // =========================================================================
  function showError(msg) {
    const el = document.getElementById("errorBanner");
    el.textContent = msg;
    el.hidden = false;
  }

  function hideError() {
    const el = document.getElementById("errorBanner");
    el.hidden = true;
    el.textContent = "";
  }

  function stageLabel(stage) {
    const mapStages = {
      queued: "stageQueued",
      starting: "stageStarting",
      acquisition: "stageAcquisition",
      geometry_3d: "stageGeometry3d",
      segmentation: "stageSegmentation",
      scoring: "stageScoring",
      completed: "stageCompleted",
    };
    return t(mapStages[stage] || "stageStarting");
  }

  function updateProgress(stage, pct, msg) {
    const card = document.getElementById("progressCard");
    card.hidden = false;
    document.getElementById("progressStage").textContent = stageLabel(stage);
    document.getElementById("progressPct").textContent = `${pct}%`;
    document.getElementById("progressFill").style.width = `${Math.max(4, pct)}%`;
    document.getElementById("progressMsg").textContent = msg || "";
  }

  async function runAnalysis() {
    if (!currentPolygonGeoJSON || isRunning) return;
    if (currentZoneAreaM2 < MIN_ZONE_AREA_M2) {
      showError(t("zoneTooSmall"));
      return;
    }
    if (currentZoneAreaM2 > MAX_ZONE_AREA_M2) {
      showError(t("zoneTooLarge").replace("{area}", formatArea(currentZoneAreaM2)));
      return;
    }
    isRunning = true;
    hideError();

    const btn = document.getElementById("analyzeBtn");
    const btnLabel = document.getElementById("analyzeBtnLabel");
    btn.disabled = true;
    btnLabel.textContent = t("analyzingBtn");

    const efficiencyPct = parseFloat(document.getElementById("efficiencyInput").value) || 21;
    const minArea = parseFloat(document.getElementById("minAreaInput").value) || 250;
    const coveragePct = parseFloat(document.getElementById("coverageInput").value) || 50;
    const tiltDeg = parseFloat(document.getElementById("tiltInput").value) || 10;

    try {
      updateProgress("queued", 3, "Submitting polygon to Modal serverless GPU…");
      const postResp = await fetch(`${API_BASE}/api/v1/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          polygon: currentPolygonGeoJSON,
          options: {
            panel_efficiency: Math.max(0.1, Math.min(0.3, efficiencyPct / 100)),
            min_parking_area_m2: Math.max(50, Math.min(20000, minArea)),
            canopy_coverage_ratio: Math.max(0.175, Math.min(0.8, coveragePct / 100)),
            canopy_tilt_deg: Math.max(5, Math.min(25, tiltDeg)),
          },
        }),
      });

      if (!postResp.ok) {
        const errBody = await postResp.json().catch(() => ({}));
        throw new Error(errBody.detail || `HTTP ${postResp.status}`);
      }

      const { job_id } = await postResp.json();

      const startedAt = Date.now();
      while (true) {
        await new Promise((r) => setTimeout(r, 1200));
        const pollResp = await fetch(`${API_BASE}/api/v1/jobs/${encodeURIComponent(job_id)}`);
        if (!pollResp.ok) {
          throw new Error(`Polling error (HTTP ${pollResp.status})`);
        }
        const job = await pollResp.json();
        updateProgress(job.stage || job.status, job.progress || 10, job.message || "");

        if (job.status === "completed" && job.result) {
          lastResult = job.result;
          renderResults(job.result);
          break;
        }
        if (job.status === "failed") {
          throw new Error(job.error || "Analysis failed on GPU worker.");
        }
        if (Date.now() - startedAt > 240_000) {
          throw new Error("Analysis timed out after 4 minutes.");
        }
      }
    } catch (err) {
      showError(err.message || String(err));
      document.getElementById("progressCard").hidden = true;
    } finally {
      isRunning = false;
      btn.disabled = !currentPolygonGeoJSON || currentZoneAreaM2 < MIN_ZONE_AREA_M2;
      btnLabel.textContent = t("analyzeBtn");
    }
  }

  document.getElementById("analyzeBtn").addEventListener("click", runAnalysis);

  // =========================================================================
  // Score Visualization, Map Rendering & Export
  // =========================================================================
  function scoreColor(score) {
    if (score >= 80) return "#16a34a";
    if (score >= 65) return "#84cc16";
    if (score >= 45) return "#ebb41c";
    return "#ef4444";
  }

  function compassLabel(deg) {
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return dirs[Math.round(((deg % 360) / 45)) % 8];
  }

  function tierLabel(tier) {
    return t(`tier_${tier || "voluntary"}`);
  }

  function cueLabel(p) {
    const base = t(`cue_${p.detection_cue || "vector_map"}`);
    if (p.detected_cars_count > 0) {
      return `${base} (~${p.detected_cars_count} ${t("carsUnit")})`;
    }
    return base;
  }

  function styleParkingFeature(feature) {
    const score = feature.properties.potential_score || 0;
    const isSel = feature.properties.parking_id === selectedParkingId;
    const color = scoreColor(score);
    return {
      color: isSel ? "#111111" : color,
      weight: isSel ? 3.5 : 2.2,
      fillColor: color,
      fillOpacity: isSel ? 0.68 : 0.42,
    };
  }

  function buildPopupHtml(p) {
    const color = scoreColor(p.potential_score);
    const title = p.parking_name || t("outdoorParking");
    const yieldStr =
      p.estimated_kwh_year >= 10_000
        ? `${(p.estimated_kwh_year / 1000).toFixed(1)} MWh/yr`
        : `${p.estimated_kwh_year.toLocaleString()} kWh/yr`;

    return `
      <div class="sp-popup">
        <div class="sp-popup__header">
          <span class="sp-popup__title">${escapeHtml(title)}</span>
          <span class="sp-score-badge" style="background:${color}">${p.potential_score}/100</span>
        </div>
        <div class="sp-popup__tier">
          <span class="sp-tier-badge sp-tier-badge--${escapeHtml(p.regulatory_tier)}">${escapeHtml(tierLabel(p.regulatory_tier))}</span>
          <span class="sp-source-tag">${escapeHtml(p.detection_source)}</span>
        </div>
        <div class="sp-popup__grid">
          <div><span>${t("estYield")}</span><strong>${yieldStr}</strong></div>
          <div><span>${t("peakPower")}</span><strong>${p.peak_power_kwp} kWp</strong></div>
          <div><span>${t("grossArea")} / ${t("netArea")}</span><strong>${Math.round(p.surface_brute_m2).toLocaleString()} / ${Math.round(p.surface_nette_m2).toLocaleString()} m²</strong></div>
          <div><span>${t("canopyArea")}</span><strong>${Math.round(p.canopy_area_m2).toLocaleString()} m²</strong></div>
          <div><span>${t("huwartMin")}</span><strong>${p.huwart_min_pv_m2 > 0 ? `${Math.round(p.huwart_min_pv_m2).toLocaleString()} m²` : "—"}</strong></div>
          <div><span>${t("spaces")}</span><strong>~${p.estimated_spaces.toLocaleString()}</strong></div>
          <div><span>${t("treeCanopy")} / ${t("shading")}</span><strong>${p.tree_canopy_pct}% / ${Math.round(p.shading_factor * 100)}%</strong></div>
          <div><span>${t("slopeAz")}</span><strong>${p.ground_slope_deg}° / ${Math.round(p.canopy_azimuth_deg)}° ${compassLabel(p.canopy_azimuth_deg)}</strong></div>
          <div style="grid-column: 1 / -1"><span>${t("visualCue")}</span><strong>${escapeHtml(cueLabel(p))}</strong></div>
        </div>
      </div>
    `;
  }

  function bindParkingInteractions(feature, layer) {
    const id = feature.properties.parking_id;
    parkingLayerById.set(id, layer);
    layer.bindPopup(buildPopupHtml(feature.properties), { maxWidth: 310 });
    layer.on("click", () => selectParking(id, false));
  }

  function selectParking(parkingId, flyTo) {
    selectedParkingId = parkingId;
    parkingsLayer.setStyle(styleParkingFeature);

    document.querySelectorAll(".sp-roof-card").forEach((el) => {
      el.classList.toggle("is-selected", el.dataset.parkingId === parkingId);
    });

    const layer = parkingLayerById.get(parkingId);
    if (layer) {
      if (flyTo) {
        map.fitBounds(layer.getBounds(), { maxZoom: 18, padding: [50, 50] });
      }
      layer.openPopup();
    }
  }

  function renderResults(collection) {
    const section = document.getElementById("resultsSection");
    section.hidden = false;

    const s = collection.summary;
    const yieldText =
      s.total_estimated_kwh_year >= 1_000_000
        ? `${(s.total_estimated_kwh_year / 1_000_000).toFixed(2)} GWh/yr`
        : s.total_estimated_kwh_year >= 10_000
        ? `${(s.total_estimated_kwh_year / 1000).toFixed(1)} MWh/yr`
        : `${s.total_estimated_kwh_year.toLocaleString()} kWh/yr`;

    document.getElementById("kpiYield").textContent = yieldText;
    document.getElementById("kpiPower").textContent = `${s.total_peak_power_kwp.toFixed(1)} kWp`;
    document.getElementById("kpiCanopyArea").textContent = formatArea(s.total_canopy_area_m2);
    document.getElementById("kpiGrossArea").textContent = `${formatArea(s.total_surface_brute_m2)} gross`;
    document.getElementById("kpiParkings").textContent = String(s.parkings_detected);
    document.getElementById("kpiHuwartCount").textContent = `${s.huwart_obligated_count} Loi Huwart`;
    document.getElementById("kpiCo2").textContent = `${(
      s.total_co2_avoided_kg_year / 1000
    ).toFixed(1)} t/yr`;
    document.getElementById("kpiSpaces").textContent = `~${s.total_estimated_spaces.toLocaleString()} ${
      currentLang === "fr" ? "places" : "spaces"
    }`;

    document.getElementById("metaStrip").innerHTML = `
      <span><strong>MNS:</strong> ${escapeHtml(s.mns_source)}</span>
      <span><strong>Compute:</strong> ${escapeHtml(s.compute_device)}</span>
      <span><strong>Time:</strong> ${s.processing_time_sec}s</span>
    `;

    applyFilters();
  }

  function applyFilters() {
    if (!lastResult) return;
    const minScore = parseInt(document.getElementById("scoreFilter").value, 10) || 0;
    document.getElementById("scoreFilterVal").textContent = String(minScore);

    const filtered = lastResult.features.filter((f) => {
      const p = f.properties;
      if ((p.potential_score || 0) < minScore) return false;
      if (activeTierFilter === "obligated" && !p.huwart_obligated) return false;
      if (activeTierFilter === "huwart_2026" && p.regulatory_tier !== "huwart_2026") return false;
      return true;
    });

    parkingsLayer.clearLayers();
    parkingLayerById.clear();
    parkingsLayer.addData({ type: "FeatureCollection", features: filtered });

    const listEl = document.getElementById("parkingList");
    listEl.innerHTML = "";

    if (!filtered.length) {
      listEl.innerHTML = `<p class="sp-subtitle">${escapeHtml(t("noParkings"))}</p>`;
      return;
    }

    filtered.forEach((f, idx) => {
      const p = f.properties;
      const card = document.createElement("div");
      card.className = "sp-roof-card" + (p.parking_id === selectedParkingId ? " is-selected" : "");
      card.dataset.parkingId = p.parking_id;
      const yieldShort =
        p.estimated_kwh_year >= 10_000
          ? `${(p.estimated_kwh_year / 1000).toFixed(1)} MWh/yr`
          : `${p.estimated_kwh_year.toLocaleString()} kWh/yr`;

      card.innerHTML = `
        <div class="sp-roof-card__top">
          <span class="sp-roof-card__title">#${idx + 1} · ${escapeHtml(
        p.parking_name || t("outdoorParking")
      )}</span>
          <span class="sp-score-badge" style="background:${scoreColor(p.potential_score)}">${
        p.potential_score
      }/100</span>
        </div>
        <div class="sp-roof-card__badges">
          <span class="sp-tier-badge sp-tier-badge--${escapeHtml(p.regulatory_tier)}">${escapeHtml(
        tierLabel(p.regulatory_tier)
      )}</span>
          <span class="sp-source-tag">${escapeHtml(p.detection_source)}</span>
        </div>
        <div class="sp-roof-card__metrics">
          <span><strong>${yieldShort}</strong> (${p.peak_power_kwp} kWp)</span>
          <span>${formatArea(p.surface_brute_m2)}</span>
          <span>~${p.estimated_spaces} pl.</span>
          ${p.detected_cars_count > 0 ? `<span>🚗 ~${p.detected_cars_count}</span>` : ""}
          <span>🌳 ${p.tree_canopy_pct}%</span>
          <span>☀ ${Math.round(p.shading_factor * 100)}%</span>
        </div>
      `;
      card.addEventListener("click", () => selectParking(p.parking_id, true));
      listEl.appendChild(card);
    });
  }

  document.getElementById("scoreFilter").addEventListener("input", applyFilters);

  document.querySelectorAll("[data-tier-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTierFilter = btn.getAttribute("data-tier-filter") || "all";
      document.querySelectorAll("[data-tier-filter]").forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
      applyFilters();
    });
  });

  // Exports
  function triggerDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  document.getElementById("exportGeojsonBtn").addEventListener("click", () => {
    if (!lastResult) return;
    triggerDownload(
      "parking-prospector-results.geojson",
      JSON.stringify(lastResult, null, 2),
      "application/geo+json"
    );
  });

  document.getElementById("exportCsvBtn").addEventListener("click", () => {
    if (!lastResult) return;
    const cols = [
      "parking_id",
      "source_id",
      "parking_name",
      "detection_source",
      "detection_cue",
      "detected_cars_count",
      "has_marked_slots",
      "regulatory_tier",
      "huwart_obligated",
      "huwart_deadline",
      "exempt_tree_shading",
      "potential_score",
      "estimated_kwh_year",
      "peak_power_kwp",
      "surface_brute_m2",
      "surface_obstacles_m2",
      "surface_nette_m2",
      "canopy_area_m2",
      "huwart_min_pv_m2",
      "tree_canopy_pct",
      "estimated_spaces",
      "ground_slope_deg",
      "canopy_tilt_deg",
      "canopy_azimuth_deg",
      "shading_factor",
      "irradiance_kwh_m2_year",
      "co2_avoided_kg_year",
    ];
    const rows = [
      cols.join(","),
      ...lastResult.features.map((f) =>
        cols
          .map((c) => {
            const v = f.properties[c] ?? "";
            const s = String(v).replace(/"/g, '""');
            return s.includes(",") ? `"${s}"` : s;
          })
          .join(",")
      ),
    ];
    triggerDownload("parking-prospector-results.csv", rows.join("\n"), "text/csv;charset=utf-8;");
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Initialize
  applyLanguage(currentLang);
  if (window.SBLabAuth) {
    window.SBLabAuth.init({
      apiBase: API_BASE,
      projectName: "Parking Prospector",
    });
  }
})();
