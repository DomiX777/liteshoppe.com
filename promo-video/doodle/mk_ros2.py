import json, subprocess, numpy as np
segs=[(0,1.13,'كتسيّر مطعمك؟',[1]),(1.44,5.77,'واش باقي كتضيع الوقت بين الطلبات، الطاولات، والمطبخ؟',[3,5,6,7]),(6.13,8.26,'وكتلقى صعوبة تنظم الخدمة ديالك؟',[1]),
(8.74,9.94,'هنا كتجي كوبراكس!',[2]),(10.10,11.78,'سيستيم POS',[1]),
(12.3,15.1,'الزبون غير كيسكاني QR Code ديال الطابلة،',[2,3,4]),(15.69,16.62,'كيشوف المينيو',[1]),(16.85,18.84,'وكيطلب مباشرة من تيليفونو،',[1]),(19.13,20.55,'بلا ما يحمل حتى تطبيق.',[4]),
(21.09,23.63,'والطلب كيوصل مباشرة للمطبخ،',[3]),(24.02,28.27,'باش الفريق ديالك يتابع الطلبات وينظم التحضير بسهولة.',[7]),
(28.71,31.49,'النادل حتى هو عندو نظام خاص بيه،',[0,4]),(31.91,33.3,'يقدر يسير الطاولات،',[2]),(33.64,36.88,'يسجل الطلبات، ويشوف الفواتير من بلاصة وحدة.',[1,3]),
(37.31,41.15,'كتكون عندك لوحة تحكم كتخليك تراقب المبيعات،',[2,3,6]),(41.55,43.52,'تسير المينيو والموظفين،',[1,2]),(43.81,46.23,'وتعرف شنو واقع فالمطعم ديالك.',[2]),
(46.81,48.87,'كلشي مجموع فبلاصة وحدة.',[1]),(49.41,50.59,'خدم بذكاء،',[1]),(50.9,53.38,'نظم مطعمك، وطور الخدمة ديالك',[0,2]),(53.74,55.22,'كوبراكس POS!',[0,1])]
caps=[]
for a,b,txt,hl in segs:
    ws=txt.split(); L=[len(w)+2 for w in ws]; tot=sum(L); acc=0; tm=[]
    for l in L: tm.append(round(a+(b-a)*acc/tot,3)); acc+=l
    words=[[w,tm[i]]+([1] if i in hl else []) for i,w in enumerate(ws)]
    for c in range(0,len(words),5): ch=words[c:c+5]; caps.append([ch,ch[0][1]-0.12,None])
for i in range(len(caps)): caps[i][2]=caps[i+1][1] if i+1<len(caps) else 99
raw=subprocess.run(['ffmpeg','-loglevel','error','-i','audio/ros_vo_cobrax.wav','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
x=np.frombuffer(raw,'<i2').astype(float)/32768; hop=16000//30
env=[float(np.sqrt(np.mean(x[i*hop:(i+1)*hop]**2))) for i in range(len(x)//hop)]; m=max(env)
json.dump({'caps':caps,'env':[round(v/m,3) for v in env],'dur':56.4},open('timeline_cobrax_pos.json','w'),ensure_ascii=False)
s=open('ros.html').read()
def rep(a,b):
    global s
    assert a in s, a[:70]; s=s.replace(a,b)
rep("timeline_ros.json","timeline_cobrax_pos.json")
rep("[19.1, '#d6ebff', '#f1f8ff'], [26.8, '#e6e0ff', '#f6f3ff'], [35.6, '#fff0c4', '#fffaea'], [46.8, '#fde9d4', '#fff4e6']]","[20.8, '#d6ebff', '#f1f8ff'], [28.5, '#e6e0ff', '#f6f3ff'], [36.95, '#fff0c4', '#fffaea'], [46.5, '#fde9d4', '#fff4e6']]")
a=s.index("const PT = ["); b=s.index("];",a)+2
s=s[:a]+"const PT = [[0, 'wave', 540], [1.4, 'confused', 300], [6.1, 'tired', 290], [8.6, 'jump', 220], [12.1, 'point', 250], [20.8, 'point', 230], [28.5, 'none'], [41.45, 'point', 230], [46.5, 'jump', 190], [52.3, 'point', 210]];"+s[b:]
a=s.index("const HEADS = ["); b=s.index("];",a)+2
s=s[:a]+"const HEADS = [[0.3, 8.4, ['Running', 'a', 'Restaurant?'], [2]], [12.2, 20.6, ['Scan.', 'Choose.', 'Order.'], [0, 1, 2], [12.3, 15.7, 16.9]], [21.1, 28.3, ['Smart', 'Kitchen'], [0, 1]], [28.8, 36.8, ['Tables.', 'Orders.', 'Staff.'], [0, 1, 2], [28.8, 31.9, 33.6]], [37.3, 46.3, ['See', 'Everything'], [1]]];"+s[b:]
rep('letter-spacing="6">ROS</text>','letter-spacing="6">POS</text>\n  <text id="lgb" x="260" y="345" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="40" fill="#5b6c96" letter-spacing="8">by COBRAX</text>')
rep("addImg('s5owner', 'prop_owner.png', 770, 1119, 380, 488, 523);","addImg('s5owner', 'prop_revenue.png', 790, 1100, 360, 225, 188);\nadd('s5all', `<div class=\"bubble\" style=\"direction:rtl\">📱 تطبيق كتشوف فيه كلشي</div>`, 520, 560, 520, 90);")
rep("One System.</div>`, 240, 650, 800, 160);","One System.</div>`, 240, 700, 800, 160);")
a=s.index("function scene(t) {"); b=s.index("/* headline */")
s=s[:a]+open('scene_ros2.js').read()+s[b:]
open('ros2.html','w').write(s); print('ok')
